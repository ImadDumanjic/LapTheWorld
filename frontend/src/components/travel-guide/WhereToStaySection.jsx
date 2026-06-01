import { useTranslation } from 'react-i18next'
import { Map, MapMarker, MapPopup, MapTileLayer, MapZoomControl } from '@/components/ui/map'

const markerStyles = `
  .leaflet-div-icon { background: none !important; border: none !important; }

  .ltw-pin {
    transition: transform 220ms ease, filter 220ms ease;
    cursor: pointer;
  }
  .ltw-pin:hover {
    transform: scale(1.2);
    filter: drop-shadow(0 0 10px rgba(77,208,225,0.7));
  }

  .ltw-hotel-pin {
    transition: transform 220ms ease, filter 220ms ease;
    cursor: pointer;
  }
  .ltw-hotel-pin:hover {
    transform: scale(1.2);
    filter: drop-shadow(0 0 10px rgba(255,180,50,0.65));
  }

  .leaflet-popup {
    background: transparent !important;
    box-shadow: none !important;
    border: none !important;
  }
  .leaflet-popup-content-wrapper {
    background: rgba(8,18,28,0.97) !important;
    border: 1px solid rgba(255,255,255,0.10) !important;
    border-radius: 10px !important;
    box-shadow: 0 8px 28px rgba(0,0,0,0.65) !important;
    padding: 0 !important;
    color: inherit !important;
  }
  .leaflet-popup-content {
    margin: 14px 16px !important;
    width: auto !important;
  }
  .leaflet-popup-tip-container {
    overflow: visible !important;
  }
  .leaflet-popup-tip {
    background: rgba(8,18,28,0.97) !important;
    box-shadow: none !important;
  }
  .leaflet-popup-close-button {
    color: rgba(255,180,50,0.85) !important;
    font-size: 14px !important;
    line-height: 1 !important;
    width: 20px !important;
    height: 20px !important;
    right: 8px !important;
    top: 8px !important;
    padding: 0 !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    background: rgba(255,180,50,0.10) !important;
    border: 1px solid rgba(255,180,50,0.30) !important;
    border-radius: 6px !important;
  }
  .leaflet-popup-close-button:hover {
    color: rgba(255,180,50,1) !important;
    background: rgba(255,180,50,0.20) !important;
    border-color: rgba(255,180,50,0.55) !important;
  }
`

function extractCity(address, fallback) {
  if (!address) return fallback ?? ''
  const parts = address.split(', ')
  const last = parts[parts.length - 1]?.trim()
  if (!last) return fallback ?? ''
  return last.replace(/^\d+\s*/, '') || (fallback ?? '')
}

function CircuitPin() {
  return (
    <div
      className="ltw-pin"
      style={{
        width: 36, height: 36, borderRadius: '50%',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'radial-gradient(circle, rgba(77,208,225,0.16) 0%, transparent 72%)',
        boxShadow: '0 0 0 1.5px rgba(77,208,225,0.24), 0 0 20px rgba(77,208,225,0.42)',
      }}
    >
      <div
        style={{
          width: 26, height: 26, borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: 'rgba(8,20,30,0.92)',
          border: '1.5px solid rgba(77,208,225,0.52)',
          boxShadow: 'inset 0 1px 0 rgba(100,200,220,0.1)',
        }}
      >
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="rgba(120,220,235,0.92)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
          <line x1="4" y1="22" x2="4" y2="15" />
        </svg>
      </div>
    </div>
  )
}

function HotelPin() {
  return (
    <div
      className="ltw-hotel-pin"
      style={{
        width: 30, height: 30, borderRadius: '50%',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'radial-gradient(circle, rgba(255,180,50,0.18) 0%, transparent 72%)',
        boxShadow: '0 0 0 1.5px rgba(255,180,50,0.30), 0 0 14px rgba(255,180,50,0.32)',
      }}
    >
      <div
        style={{
          width: 22, height: 22, borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: 'rgba(8,20,30,0.92)',
          border: '1.5px solid rgba(255,180,50,0.52)',
          boxShadow: 'inset 0 1px 0 rgba(255,200,80,0.10)',
        }}
      >
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="rgba(255,180,50,0.88)" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 19V9a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v10" />
          <path d="M3 15h18" />
          <path d="M7 8V5h10v3" />
        </svg>
      </div>
    </div>
  )
}

function LiveMap({ coordinates, city, country, hotels, guideCity }) {
  const { t } = useTranslation('accommodation')
  const { lat, lng } = coordinates
  const DARK_TILES = 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png'

  return (
    <div
      className="relative w-full rounded-2xl overflow-hidden"
      style={{ height: 420, border: '1px solid rgba(255,255,255,0.06)' }}
    >
      <style>{markerStyles}</style>

      <Map
        center={[lat, lng]}
        zoom={14}
        style={{ height: '100%', minHeight: 0 }}
        className="rounded-2xl"
      >
        <MapTileLayer url={DARK_TILES} />
        <MapZoomControl position="bottom-3 right-3" />

        <MapMarker position={[lat, lng]} icon={<CircuitPin />} iconAnchor={[18, 18]} />

        {hotels.map(hotel => {
          const typeLabel = hotel.type
            ? t(`type.${hotel.type}`, { defaultValue: hotel.type })
            : null
          const city = extractCity(hotel.address, guideCity)
          const bookingUrl = `https://www.booking.com/searchresults.html?ss=${encodeURIComponent(hotel.name + ' ' + city)}`

          return (
            <MapMarker
              key={hotel.id ?? `${hotel.lat},${hotel.lng}`}
              position={[hotel.lat, hotel.lng]}
              icon={<HotelPin />}
              iconAnchor={[15, 15]}
              popupAnchor={[0, -15]}
            >
              <MapPopup minWidth={220} maxWidth={280}>

                {/* Type chip */}
                {typeLabel && (
                  <div style={{ marginBottom: 8 }}>
                    <span style={{
                      display: 'inline-block',
                      fontSize: 9,
                      fontWeight: 800,
                      letterSpacing: '2px',
                      textTransform: 'uppercase',
                      color: 'rgba(255,180,50,0.72)',
                      background: 'rgba(255,180,50,0.10)',
                      border: '1px solid rgba(255,180,50,0.20)',
                      borderRadius: 5,
                      padding: '2px 7px',
                    }}>
                      {typeLabel}
                    </span>
                  </div>
                )}

                {/* Name */}
                <p style={{ fontSize: 13, fontWeight: 700, color: 'rgba(255,255,255,0.92)', lineHeight: 1.3, marginBottom: 6 }}>
                  {hotel.name}
                </p>

                {/* Stars */}
                {hotel.stars > 0 && (
                  <div style={{ marginBottom: 6, display: 'flex', alignItems: 'center', gap: 2 }}>
                    {Array.from({ length: hotel.stars }).map((_, i) => (
                      <span key={i} style={{ color: 'rgba(255,200,75,0.82)', fontSize: 11, lineHeight: 1 }}>★</span>
                    ))}
                    <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.28)', marginLeft: 4 }}>
                      {t('stars', { count: hotel.stars })}
                    </span>
                  </div>
                )}

                {/* Distance */}
                {hotel.distance_km != null && (
                  <p style={{ fontSize: 11, color: 'rgba(100,168,200,0.75)', marginBottom: 5 }}>
                    {t('distance', { km: hotel.distance_km })}
                  </p>
                )}

                {/* Address */}
                {hotel.address && (
                  <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)', lineHeight: 1.5, marginBottom: 12 }}>
                    {hotel.address}
                  </p>
                )}

                {/* Divider */}
                <div style={{ height: 1, background: 'rgba(255,255,255,0.07)', marginBottom: 10 }} />

                {/* Booking CTA */}
                <a
                  href={bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'block',
                    width: '100%',
                    boxSizing: 'border-box',
                    padding: '8px 10px',
                    background: 'linear-gradient(135deg, rgba(44,83,100,0.7), rgba(28,55,70,0.9))',
                    border: '1px solid rgba(44,83,100,0.5)',
                    borderRadius: 7,
                    fontSize: 10,
                    fontWeight: 800,
                    letterSpacing: '0.8px',
                    textTransform: 'uppercase',
                    color: 'rgba(255,255,255,0.85)',
                    textDecoration: 'none',
                    textAlign: 'center',
                    marginBottom: 7,
                  }}
                >
                  {t('viewOnBooking')} →
                </a>


              </MapPopup>
            </MapMarker>
          )
        })}
      </Map>

      <div
        className="absolute top-3 left-3 px-3 py-1.5 rounded-lg z-[1000]"
        style={{ background: 'rgba(10,22,30,0.85)', border: '1px solid rgba(255,255,255,0.07)' }}
      >
        <p className="text-[9px] font-extrabold tracking-[2.5px] uppercase" style={{ color: 'rgba(100,168,200,0.62)' }}>
          {city}, {country}
        </p>
      </div>
    </div>
  )
}

function SectionTitle({ title }) {
  return (
    <div className="mb-6">
      <h2 className="text-[28px] sm:text-[32px] font-extrabold uppercase text-white tracking-[2px]" style={{ lineHeight: 1 }}>
        {title}
      </h2>
      <div
        className="mt-3"
        style={{ width: 52, height: 2, borderRadius: 2, background: 'linear-gradient(to right, rgba(44,83,100,0.9), rgba(44,83,100,0.1))' }}
      />
    </div>
  )
}

export default function WhereToStaySection({ guide, accommodation }) {
  const { t: tRaceWeekend } = useTranslation('raceWeekend')
  const { t } = useTranslation('accommodation')
  const hotels = accommodation ?? guide.hotels ?? []

  return (
    <section id="where-to-stay-map">
      <SectionTitle title={tRaceWeekend('whereToStay.title')} />
      <LiveMap
        coordinates={guide.coordinates}
        city={guide.city}
        country={guide.country}
        guideCity={guide.city}
        hotels={hotels}
      />
      {accommodation && (
        <p className="mt-3 text-right text-[10px]" style={{ color: 'rgba(255,255,255,0.22)' }}>
          <a
            href="https://www.openstreetmap.org/copyright"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'rgba(100,168,200,0.38)' }}
          >
            {t('dataSource')}
          </a>
        </p>
      )}
    </section>
  )
}
