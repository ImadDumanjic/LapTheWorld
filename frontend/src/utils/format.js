const LOCALE_MAP = { en: 'en-GB', bs: 'bs-BA' }

function getLocale(lang) {
  return LOCALE_MAP[lang] ?? 'en-GB'
}

export function formatDate(dateStr, lang) {
  return new Date(dateStr).toLocaleDateString(getLocale(lang), {
    day: 'numeric', month: 'long', year: 'numeric',
  })
}

export function formatShortDate(dateStr, lang) {
  return new Date(dateStr).toLocaleDateString(getLocale(lang), {
    day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
  })
}

export function formatMonthYear(dateStr, lang) {
  return new Date(dateStr).toLocaleDateString(getLocale(lang), {
    month: 'long', year: 'numeric',
  })
}

export function formatNumber(num, lang) {
  return new Intl.NumberFormat(getLocale(lang)).format(num)
}

// Replaces the manual .toFixed(3).replace('.', ',') hack in CircuitInfoSection
export function formatLength(km, lang) {
  if (km == null) return '—'
  return new Intl.NumberFormat(getLocale(lang), {
    minimumFractionDigits: 3,
    maximumFractionDigits: 3,
  }).format(km)
}
