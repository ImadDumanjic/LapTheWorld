import { Router } from 'express'
import Guide from '../../models/Guide.js'
import { haversineKm } from '../utils/distance.js'

const router = Router()

// In-memory cache: slug → { savedAt, data }
const cache = new Map()
const CACHE_TTL_MS = 24 * 60 * 60 * 1000

const OVERPASS_URL = 'https://overpass-api.de/api/interpreter'
const RADIUS_M = 10000
const RESULT_LIMIT = 30
const TIMEOUT_MS = 30000

function overpassQuery(lat, lng) {
  return `[out:json][timeout:25];
(
  node["tourism"~"hotel|hostel|guest_house|apartment|motel"](around:${RADIUS_M},${lat},${lng});
  way["tourism"~"hotel|hostel|guest_house|apartment|motel"](around:${RADIUS_M},${lat},${lng});
);
out center;`
}

function buildAddress(tags) {
  const street =
    tags['addr:street'] && tags['addr:housenumber']
      ? `${tags['addr:street']} ${tags['addr:housenumber']}`
      : (tags['addr:street'] ?? null)
  const parts = [street, tags['addr:postcode'], tags['addr:city']].filter(Boolean)
  return parts.length ? parts.join(', ') : null
}

function normalizeElement(el, circuitLat, circuitLng) {
  const tags = el.tags ?? {}
  if (!tags.name) return null

  let lat, lng
  if (el.type === 'node') {
    lat = el.lat
    lng = el.lon
  } else if (el.type === 'way' && el.center) {
    lat = el.center.lat
    lng = el.center.lon
  } else {
    return null
  }

  const starsRaw = tags['stars'] ?? tags['star_rating'] ?? null
  const stars = starsRaw != null ? (parseInt(starsRaw, 10) || null) : null

  return {
    id: `${el.type}/${el.id}`,
    name: tags.name,
    type: tags.tourism ?? 'hotel',
    lat,
    lng,
    distance_km: Math.round(haversineKm(circuitLat, circuitLng, lat, lng) * 10) / 10,
    address: buildAddress(tags),
    website: tags['contact:website'] ?? tags['website'] ?? null,
    stars,
    phone: tags['contact:phone'] ?? tags['phone'] ?? null,
  }
}

router.get('/:slug', async (req, res) => {
  const { slug } = req.params

  const cached = cache.get(slug)
  if (cached && Date.now() - cached.savedAt < CACHE_TTL_MS) {
    return res.json(cached.data)
  }

  let guide
  try {
    guide = await Guide.findByPk(slug)
  } catch (err) {
    console.error('accommodation: DB error:', err.message)
    return res.status(500).json({ error: 'internal_error' })
  }

  if (!guide) return res.status(404).json({ error: 'guide_not_found' })

  const lat = parseFloat(guide.lat)
  const lng = parseFloat(guide.lng)

  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), TIMEOUT_MS)

  let overpassRes
  try {
    const overpassGetUrl = `${OVERPASS_URL}?data=${encodeURIComponent(overpassQuery(lat, lng))}`
    console.log(`accommodation: fetching Overpass for ${slug}…`)
    overpassRes = await fetch(overpassGetUrl, {
      signal: controller.signal,
      headers: {
        'Accept': 'application/json',
        'User-Agent': 'LapTheWorld/1.0 (F1 travel guide; https://laptheworld.com)',
      },
    })
    console.log(`accommodation: Overpass responded ${overpassRes.status} for ${slug}`)
  } catch (err) {
    clearTimeout(timeoutId)
    const label = err.name === 'AbortError' ? 'timeout' : 'fetch error'
    console.error(`accommodation: Overpass ${label}:`, err.message)
    return res.status(503).json({ error: 'accommodation_unavailable' })
  }
  clearTimeout(timeoutId)

  if (!overpassRes.ok) {
    const errBody = await overpassRes.text().catch(() => '(unreadable)')
    console.error(`accommodation: Overpass returned ${overpassRes.status}:`, errBody.slice(0, 400))
    return res.status(503).json({ error: 'accommodation_unavailable' })
  }

  let body
  try {
    body = await overpassRes.json()
  } catch (err) {
    console.error('accommodation: Overpass JSON parse error:', err.message)
    return res.status(503).json({ error: 'accommodation_unavailable' })
  }

  const results = (body.elements ?? [])
    .map(el => normalizeElement(el, lat, lng))
    .filter(Boolean)
    .sort((a, b) => a.distance_km - b.distance_km)
    .slice(0, RESULT_LIMIT)

  cache.set(slug, { savedAt: Date.now(), data: results })

  res.json(results)
})

export default router
