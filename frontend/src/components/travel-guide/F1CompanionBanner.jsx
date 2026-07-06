import { useTranslation } from 'react-i18next'

const URL = 'https://f1-weekend-companion-frontend.vercel.app/login'

function CheckeredDecoration() {
  return (
    <svg
      className="absolute bottom-0 right-0 pointer-events-none select-none"
      width="180"
      height="140"
      viewBox="0 0 180 140"
      fill="none"
      aria-hidden="true"
      style={{ opacity: 0.06 }}
    >
      {[0, 1, 2, 3, 4, 5].map(col =>
        [0, 1, 2, 3].map(row => (
          (col + row) % 2 === 0 && (
            <rect
              key={`${col}-${row}`}
              x={90 + col * 15}
              y={row * 20}
              width={15}
              height={20}
              fill="white"
            />
          )
        ))
      )}
    </svg>
  )
}

export default function F1CompanionBanner() {
  const { t } = useTranslation('travel')

  return (
    <div
      className="relative rounded-2xl overflow-hidden"
      style={{
        padding: '32px 36px',
        background: 'rgba(10, 22, 31, 0.95)',
        border: '1px solid rgba(255,255,255,0.08)',
        borderLeft: '2px solid rgba(210,40,40,0.65)',
        boxShadow:
          '0 0 0 1px rgba(210,40,40,0.1), 0 8px 48px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.04)',
      }}
    >
      <div
        className="absolute top-0 left-0 pointer-events-none"
        style={{
          width: 300,
          height: 200,
          background:
            'radial-gradient(ellipse at top left, rgba(210,40,40,0.12) 0%, transparent 70%)',
        }}
      />
      <CheckeredDecoration />

      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center gap-6">
        <div className="flex flex-col gap-4 flex-1">
          <div className="flex flex-col gap-3">
            <p
              className="text-[9px] font-extrabold tracking-[3px] uppercase"
              style={{ color: 'rgba(210,100,100,0.75)' }}
            >
              {t('companion.eyebrow')}
            </p>
            <h3
              className="text-white font-bold uppercase leading-none"
              style={{ fontSize: 18, letterSpacing: '2.5px' }}
            >
              F1 Weekend Companion
            </h3>
            <div
              style={{
                height: 1,
                borderRadius: 1,
                background:
                  'linear-gradient(to right, rgba(210,40,40,0.45), rgba(44,83,100,0.2) 55%, transparent)',
              }}
            />
          </div>
          <p
            className="text-[13px] leading-relaxed"
            style={{ color: 'rgba(255,255,255,0.48)', maxWidth: 480 }}
          >
            {t('companion.description')}
          </p>
        </div>

        <a
          href={URL}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 inline-flex items-center gap-2 py-3 px-7 rounded-[50px] text-white text-[11px] font-extrabold uppercase tracking-[2.5px] transition-all duration-300"
          style={{ background: 'linear-gradient(135deg, #9b1c1c, #7f1d1d, #4a0e0e)' }}
          onMouseEnter={e => {
            e.currentTarget.style.boxShadow = '0 0 28px rgba(210,40,40,0.4)'
            e.currentTarget.style.transform = 'translateY(-1px)'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.boxShadow = ''
            e.currentTarget.style.transform = ''
          }}
        >
          {t('companion.cta')} →
        </a>
      </div>
    </div>
  )
}
