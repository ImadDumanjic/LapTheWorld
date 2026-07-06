import { useTranslation } from 'react-i18next'
import { Hotel, BedDouble, Home, Building2, MapPin, ExternalLink } from 'lucide-react'

const TYPE_ICONS = {
  hotel:       Hotel,
  hostel:      BedDouble,
  guest_house: Home,
  apartment:   Building2,
  motel:       Hotel,
}

function extractCity(address, fallback) {
  if (!address) return fallback
  const parts = address.split(', ')
  const last = parts[parts.length - 1]?.trim()
  if (!last) return fallback
  return last.replace(/^\d+\s*/, '') || fallback
}

export default function HotelCard({ hotel, circuitCity }) {
  const { t, i18n } = useTranslation('accommodation')

  const TypeIcon = TYPE_ICONS[hotel.type] ?? Hotel
  const city = extractCity(hotel.address, circuitCity)
  const bookingUrl = `https://www.booking.com/searchresults.html?ss=${encodeURIComponent(hotel.name + ' ' + city)}`
  const osmUrl = `https://www.openstreetmap.org/?mlat=${hotel.lat}&mlon=${hotel.lng}#map=18/${hotel.lat}/${hotel.lng}`
  const typeLabel = t(`type.${hotel.type}`, { defaultValue: hotel.type })
  const formattedKm = hotel.distance_km.toLocaleString(i18n.language, {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  })

  function scrollToMap() {
    document.getElementById('where-to-stay-map')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  return (
    <div
      className="relative rounded-2xl overflow-hidden flex flex-col gap-4 transition-all duration-200"
      style={{
        padding: '22px 24px',
        background: 'rgba(10, 22, 31, 0.95)',
        border: '1px solid rgba(255,255,255,0.07)',
        borderLeft: '2px solid rgba(255,180,50,0.35)',
        boxShadow: '0 4px 20px rgba(0,0,0,0.35)',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-2px)'
        e.currentTarget.style.boxShadow = '0 8px 32px rgba(0,0,0,0.45), 0 0 0 1px rgba(255,180,50,0.14)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = ''
        e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.35)'
      }}
    >
      {/* Subtle top-left glow */}
      <div
        className="absolute top-0 left-0 pointer-events-none"
        style={{
          width: 180,
          height: 120,
          background: 'radial-gradient(ellipse at top left, rgba(255,180,50,0.07) 0%, transparent 70%)',
        }}
      />

      {/* Header row: icon + name + type chip */}
      <div className="relative z-10 flex items-start gap-3">
        <div
          className="flex-shrink-0 rounded-xl flex items-center justify-center mt-0.5"
          style={{
            width: 36,
            height: 36,
            background: 'rgba(255,180,50,0.10)',
            border: '1px solid rgba(255,180,50,0.22)',
          }}
        >
          <TypeIcon size={16} style={{ color: 'rgba(255,180,50,0.82)' }} />
        </div>

        <div className="flex-1 min-w-0">
          <p
            className="font-bold text-white leading-tight mb-1.5 truncate"
            style={{ fontSize: 15, letterSpacing: '-0.2px' }}
            title={hotel.name}
          >
            {hotel.name}
          </p>
          <span
            className="inline-block text-[9px] font-extrabold tracking-[2px] uppercase rounded-md px-2 py-0.5"
            style={{
              background: 'rgba(255,180,50,0.10)',
              border: '1px solid rgba(255,180,50,0.20)',
              color: 'rgba(255,180,50,0.75)',
            }}
          >
            {typeLabel}
          </span>
        </div>
      </div>

      {/* Stars */}
      {hotel.stars != null && hotel.stars > 0 && (
        <div className="relative z-10 flex items-center gap-1">
          {Array.from({ length: hotel.stars }).map((_, i) => (
            <span key={i} style={{ color: 'rgba(255,200,75,0.80)', fontSize: 13, lineHeight: 1 }}>★</span>
          ))}
          <span
            className="ml-1 text-[10px] font-semibold"
            style={{ color: 'rgba(255,255,255,0.28)' }}
          >
            {t('stars', { count: hotel.stars })}
          </span>
        </div>
      )}

      {/* Distance + address */}
      <div className="relative z-10 flex flex-col gap-1.5">
        <div className="flex items-center gap-1.5">
          <MapPin size={11} style={{ color: 'rgba(100,168,200,0.6)', flexShrink: 0 }} />
          <span className="text-[11px] font-bold" style={{ color: 'rgba(100,168,200,0.75)' }}>
            {t('distance', { km: formattedKm })}
          </span>
        </div>

        {hotel.address && (
          <p
            className="text-[11px] leading-relaxed"
            style={{ color: 'rgba(255,255,255,0.32)', paddingLeft: 19 }}
          >
            {hotel.address}
          </p>
        )}
      </div>

      {/* CTAs */}
      <div className="relative z-10 flex flex-col gap-2 pt-1">
        <a
          href={bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 rounded-xl text-[11px] font-extrabold tracking-[1px] uppercase transition-all duration-200"
          style={{
            padding: '9px 14px',
            background: 'linear-gradient(135deg, rgba(44,83,100,0.6), rgba(28,55,70,0.8))',
            border: '1px solid rgba(44,83,100,0.45)',
            color: 'rgba(255,255,255,0.82)',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = 'linear-gradient(135deg, rgba(44,83,100,0.85), rgba(28,55,70,1))'
            e.currentTarget.style.color = '#fff'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = 'linear-gradient(135deg, rgba(44,83,100,0.6), rgba(28,55,70,0.8))'
            e.currentTarget.style.color = 'rgba(255,255,255,0.82)'
          }}
        >
          {t('viewOnBooking')}
          <ExternalLink size={11} />
        </a>

        <div className="flex gap-2">
          <a
            href={osmUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-1.5 rounded-xl text-[10px] font-bold tracking-[0.5px] transition-all duration-200"
            style={{
              padding: '7px 10px',
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)',
              color: 'rgba(255,255,255,0.42)',
            }}
            onMouseEnter={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.72)'; e.currentTarget.style.background = 'rgba(255,255,255,0.07)' }}
            onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.42)'; e.currentTarget.style.background = 'rgba(255,255,255,0.04)' }}
          >
            {t('openInMaps')}
          </a>

          <button
            type="button"
            onClick={scrollToMap}
            className="flex-1 flex items-center justify-center gap-1.5 rounded-xl text-[10px] font-bold tracking-[0.5px] transition-all duration-200"
            style={{
              padding: '7px 10px',
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)',
              color: 'rgba(255,255,255,0.42)',
              cursor: 'pointer',
            }}
            onMouseEnter={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.72)'; e.currentTarget.style.background = 'rgba(255,255,255,0.07)' }}
            onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.42)'; e.currentTarget.style.background = 'rgba(255,255,255,0.04)' }}
          >
            {t('viewOnMap')}
          </button>
        </div>
      </div>
    </div>
  )
}
