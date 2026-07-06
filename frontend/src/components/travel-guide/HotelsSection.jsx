import { useTranslation } from 'react-i18next'
import HotelCard from './HotelCard'

function SectionTitle({ title, subtitle }) {
  return (
    <div className="mb-6">
      <h2
        className="text-[28px] sm:text-[32px] font-extrabold uppercase text-white tracking-[2px]"
        style={{ lineHeight: 1 }}
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2 text-[12px]" style={{ color: 'rgba(255,255,255,0.35)' }}>
          {subtitle}
        </p>
      )}
      <div
        className="mt-3"
        style={{
          width: 52,
          height: 2,
          borderRadius: 2,
          background: 'linear-gradient(to right, rgba(44,83,100,0.9), rgba(44,83,100,0.1))',
        }}
      />
    </div>
  )
}

function SkeletonCard() {
  return (
    <div
      className="rounded-2xl animate-pulse"
      style={{
        height: 220,
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(255,255,255,0.06)',
      }}
    />
  )
}

export default function HotelsSection({ accommodation, status, guide }) {
  const { t } = useTranslation('accommodation')

  const isLoading = status === 'idle' || status === 'loading'
  const isError   = status === 'error'
  const isEmpty   = status === 'done' && accommodation?.length === 0
  const hasData   = status === 'done' && accommodation?.length > 0

  return (
    <section>
      <SectionTitle
        title={t('sectionTitle')}
        subtitle={t('sectionSubtitle')}
      />

      {/* Loading */}
      {isLoading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </div>
      )}

      {/* Error */}
      {isError && (
        <div
          className="rounded-2xl px-8 py-10 text-center"
          style={{
            background: 'rgba(10, 22, 31, 0.95)',
            border: '1px solid rgba(255,255,255,0.07)',
          }}
        >
          <p
            className="text-[13px] font-bold mb-1"
            style={{ color: 'rgba(255,255,255,0.55)' }}
          >
            {t('errorTitle')}
          </p>
          <p className="text-[11px]" style={{ color: 'rgba(255,255,255,0.28)' }}>
            {t('errorMessage')}
          </p>
        </div>
      )}

      {/* Empty */}
      {isEmpty && (
        <div
          className="rounded-2xl px-8 py-10 text-center"
          style={{
            background: 'rgba(10, 22, 31, 0.95)',
            border: '1px solid rgba(255,255,255,0.07)',
          }}
        >
          <p className="text-[12px]" style={{ color: 'rgba(255,255,255,0.32)' }}>
            {t('emptyState')}
          </p>
        </div>
      )}

      {/* Data */}
      {hasData && (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {accommodation.map(hotel => (
            <HotelCard key={hotel.id} hotel={hotel} circuitCity={guide?.city} />
          ))}
        </div>
      )}

      {/* OSM attribution — required by ODbL */}
      {!isLoading && (
        <p
          className="mt-4 text-right text-[10px]"
          style={{ color: 'rgba(255,255,255,0.22)' }}
        >
          <a
            href="https://www.openstreetmap.org/copyright"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'rgba(100,168,200,0.38)' }}
            onMouseEnter={e => { e.currentTarget.style.color = 'rgba(100,168,200,0.65)' }}
            onMouseLeave={e => { e.currentTarget.style.color = 'rgba(100,168,200,0.38)' }}
          >
            {t('dataSource')}
          </a>
        </p>
      )}
    </section>
  )
}
