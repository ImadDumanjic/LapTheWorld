const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'
const GUIDE_CACHE_TTL = 10 * 60 * 1000
const GUIDE_CACHE_VERSION = 'v2'

function normalizeLang(lang) {
  return String(lang ?? 'en').toLowerCase().split('-')[0]
}

function readCachedGuide(slug, lang) {
  try {
    const raw = sessionStorage.getItem(`guide:${GUIDE_CACHE_VERSION}:${normalizeLang(lang)}:${slug}`)
    if (!raw) return null

    const cached = JSON.parse(raw)
    if (!cached?.data || Date.now() - cached.savedAt > GUIDE_CACHE_TTL) return null
    return cached.data
  } catch {
    return null
  }
}

function cacheGuide(slug, lang, data) {
  try {
    sessionStorage.setItem(`guide:${GUIDE_CACHE_VERSION}:${normalizeLang(lang)}:${slug}`, JSON.stringify({
      savedAt: Date.now(),
      data,
    }))
  } catch {
    // Cache is an optimization only.
  }
}

export async function fetchGuides(lang = 'en') {
  const params = new URLSearchParams({ lang: normalizeLang(lang) })
  const res = await fetch(`${BASE_URL}/api/guides?${params}`)
  if (!res.ok) throw new Error('Failed to fetch guides')
  return res.json()
}

export async function fetchGuideBySlug(slug, lang = 'en') {
  const resolvedLang = normalizeLang(lang)
  const cached = readCachedGuide(slug, resolvedLang)
  if (cached) return cached

  const params = new URLSearchParams({ lang: resolvedLang })
  const res = await fetch(`${BASE_URL}/api/guides/${slug}?${params}`)
  if (res.status === 404) return null
  if (!res.ok) throw new Error('Failed to fetch guide')
  const guide = await res.json()
  cacheGuide(slug, resolvedLang, guide)
  return guide
}
