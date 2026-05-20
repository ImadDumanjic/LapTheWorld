import { Op } from 'sequelize'
import Guide from '../../models/Guide.js'
import GuideTranslation from '../../models/GuideTranslation.js'

const DEFAULT_LOCALE = 'en'
const SUPPORTED_LOCALES = new Set(['en', 'bs'])

function normalizeLocale(locale) {
  const normalized = String(locale ?? DEFAULT_LOCALE).toLowerCase().split('-')[0]
  return SUPPORTED_LOCALES.has(normalized) ? normalized : DEFAULT_LOCALE
}

function isPlainObject(value) {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value)
}

function mergeLocalizedValue(base, localized) {
  if (localized === null || localized === undefined) return base

  if (Array.isArray(base) && Array.isArray(localized)) {
    const length = Math.max(base.length, localized.length)
    return Array.from({ length }, (_, index) => mergeLocalizedValue(base[index], localized[index]))
      .filter(item => item !== undefined)
  }

  if (isPlainObject(base) && isPlainObject(localized)) {
    return Object.entries(localized).reduce(
      (merged, [key, value]) => ({
        ...merged,
        [key]: mergeLocalizedValue(base[key], value),
      }),
      { ...base }
    )
  }

  return localized
}

function readField(row, field) {
  if (!row) return undefined
  return typeof row.get === 'function' ? row.get(field) : row[field]
}

function toApiShape(row, translation = null) {
  return {
    slug:         readField(row, 'slug'),
    title:        mergeLocalizedValue(readField(row, 'title'), readField(translation, 'title')),
    country:      mergeLocalizedValue(readField(row, 'country'), readField(translation, 'country')),
    city:         mergeLocalizedValue(readField(row, 'city'), readField(translation, 'city')),
    circuit:      mergeLocalizedValue(readField(row, 'circuit'), readField(translation, 'circuit')),
    coordinates:  { lat: parseFloat(readField(row, 'lat')), lng: parseFloat(readField(row, 'lng')) },
    weather:      { location: mergeLocalizedValue(readField(row, 'weather_location'), readField(translation, 'weather_location')) },
    circuitInfo:  mergeLocalizedValue(readField(row, 'circuit_info'), readField(translation, 'circuit_info')),
    guideSections: mergeLocalizedValue(readField(row, 'guide_sections'), readField(translation, 'guide_sections')),
    hotels:       mergeLocalizedValue(readField(row, 'hotels'), readField(translation, 'hotels')),
  }
}

async function getTranslationsBySlug(slugs, locale) {
  if (locale === DEFAULT_LOCALE || slugs.length === 0) return new Map()

  const rows = await GuideTranslation.findAll({
    where: {
      guide_slug: { [Op.in]: slugs },
      locale,
    },
  })

  return new Map(rows.map(row => [readField(row, 'guide_slug'), row]))
}

export async function getAllGuides(locale = DEFAULT_LOCALE) {
  const resolvedLocale = normalizeLocale(locale)
  const rows = await Guide.findAll({ order: [['title', 'ASC']] })
  const translations = await getTranslationsBySlug(rows.map(row => readField(row, 'slug')), resolvedLocale)

  return rows
    .map(row => toApiShape(row, translations.get(readField(row, 'slug'))))
    .sort((a, b) => a.title.localeCompare(b.title))
}

export async function getGuideBySlug(slug, locale = DEFAULT_LOCALE) {
  const resolvedLocale = normalizeLocale(locale)
  const row = await Guide.findByPk(slug)
  if (!row) return null

  const translation = resolvedLocale === DEFAULT_LOCALE
    ? null
    : await GuideTranslation.findOne({
      where: {
        guide_slug: readField(row, 'slug'),
        locale: resolvedLocale,
      },
    })

  return toApiShape(row, translation)
}
