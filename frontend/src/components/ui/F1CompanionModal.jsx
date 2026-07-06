import { useTranslation } from 'react-i18next'

const COMPANION_URL = 'https://f1-weekend-companion-frontend.vercel.app/login'

function CheckeredDeco() {
  return (
    <svg
      className="absolute bottom-0 right-0 pointer-events-none select-none"
      width="160"
      height="120"
      viewBox="0 0 160 120"
      fill="none"
      aria-hidden="true"
      style={{ opacity: 0.07 }}
    >
      {[0, 1, 2, 3, 4, 5].map(col =>
        [0, 1, 2, 3].map(row =>
          (col + row) % 2 === 0 ? (
            <rect key={`${col}-${row}`} x={col * 15} y={row * 20} width={15} height={20} fill="white" />
          ) : null
        )
      )}
    </svg>
  )
}

export default function F1CompanionModal({ onClose }) {
  const { t } = useTranslation('common')

  return (
    <div
      style={{
        position: 'fixed', inset: 0, zIndex: 200,
        display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16,
      }}
    >
      {/* Backdrop */}
      <div
        style={{
          position: 'absolute', inset: 0,
          background: 'rgba(0,0,0,0.75)',
          backdropFilter: 'blur(6px)',
          WebkitBackdropFilter: 'blur(6px)',
        }}
        onClick={onClose}
      />

      {/* Card */}
      <div
        style={{
          position: 'relative', zIndex: 10,
          width: '100%', maxWidth: 440,
          background: '#0A161F',
          borderRadius: 4,
          borderLeft: '2px solid rgba(210,40,40,0.65)',
          padding: '40px 36px 32px',
          boxShadow:
            '0 0 0 1px rgba(210,40,40,0.12), 0 0 0 2px #0F2027, 0 0 32px 8px rgba(44,83,100,0.35), 0 0 60px 16px rgba(44,83,100,0.15)',
          overflow: 'hidden',
        }}
      >
        {/* Red radial glow */}
        <div
          style={{
            position: 'absolute', top: 0, left: 0, pointerEvents: 'none',
            width: 280, height: 180,
            background: 'radial-gradient(ellipse at top left, rgba(210,40,40,0.14) 0%, transparent 70%)',
          }}
        />
        <CheckeredDeco />

        {/* Close button */}
        <button
          onClick={onClose}
          aria-label={t('close')}
          style={{
            position: 'absolute', top: 14, right: 14,
            background: 'none', border: 'none', cursor: 'pointer',
            color: 'rgba(255,255,255,0.3)', padding: 4, lineHeight: 0,
            transition: 'color 0.2s',
          }}
          onMouseEnter={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.7)' }}
          onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.3)' }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>

        {/* Content */}
        <div style={{ position: 'relative', zIndex: 10 }}>
          <p
            style={{
              fontSize: 9, fontWeight: 800, letterSpacing: '3px',
              textTransform: 'uppercase', color: 'rgba(210,100,100,0.75)',
              marginBottom: 10,
            }}
          >
            {t('companionModal.eyebrow')}
          </p>

          <h3
            style={{
              color: '#fff', fontSize: 18, fontWeight: 800,
              textTransform: 'uppercase', letterSpacing: '2.5px',
              lineHeight: 1.2, marginBottom: 10,
            }}
          >
            F1 Weekend Companion
          </h3>

          <div
            style={{
              height: 1, borderRadius: 1, marginBottom: 16,
              background: 'linear-gradient(to right, rgba(210,40,40,0.45), rgba(44,83,100,0.2) 55%, transparent)',
            }}
          />

          <p
            style={{
              fontSize: 13, lineHeight: 1.75,
              color: 'rgba(255,255,255,0.48)',
              marginBottom: 28,
            }}
          >
            {t('companionModal.description')}
          </p>

          {/* CTA */}
          <a
            href={COMPANION_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            style={{
              display: 'block', width: '100%', padding: '13px 0',
              borderRadius: 8, textAlign: 'center',
              background: 'linear-gradient(135deg, #9b1c1c, #7f1d1d, #4a0e0e)',
              color: '#fff', fontSize: 11, fontWeight: 800,
              letterSpacing: '2.5px', textTransform: 'uppercase',
              textDecoration: 'none', border: 'none',
              transition: 'filter 0.2s, box-shadow 0.2s',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.filter = 'brightness(1.2)'
              e.currentTarget.style.boxShadow = '0 0 28px rgba(210,40,40,0.4)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.filter = 'brightness(1)'
              e.currentTarget.style.boxShadow = ''
            }}
          >
            {t('companionModal.cta')} →
          </a>

          {/* Dismiss */}
          <div style={{ textAlign: 'center', marginTop: 16 }}>
            <button
              onClick={onClose}
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                fontFamily: 'inherit', fontSize: 12,
                color: 'rgba(255,255,255,0.25)',
                transition: 'color 0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.5)' }}
              onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.25)' }}
            >
              {t('companionModal.maybeLater')}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
