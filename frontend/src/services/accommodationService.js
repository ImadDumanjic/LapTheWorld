const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

export async function getAccommodation(slug) {
  const res = await fetch(`${BASE_URL}/api/accommodation/${slug}`)
  if (!res.ok) throw new Error('Failed to fetch accommodation')
  return res.json()
}
