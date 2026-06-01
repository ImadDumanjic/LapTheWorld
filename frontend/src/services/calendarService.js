const JOLPICA_BASE = 'https://api.jolpi.ca/ergast/f1'
const TIMEOUT_MS = 10000

export async function fetchRaceCalendar() {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)

  let res
  try {
    res = await fetch(`${JOLPICA_BASE}/current/races.json`, { signal: controller.signal })
  } catch (err) {
    clearTimeout(timer)
    throw new Error(err.name === 'AbortError' ? 'F1 calendar request timed out' : err.message)
  }
  clearTimeout(timer)

  if (!res.ok) throw new Error(`F1 API error: ${res.status} ${res.statusText}`)

  const json = await res.json()
  const races = json?.MRData?.RaceTable?.Races
  if (!Array.isArray(races)) throw new Error('Unexpected response format from the F1 API')

  return {
    season: json?.MRData?.RaceTable?.season ?? 'Current',
    races,
  }
}
