import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

function Section({ title, children }) {
  return (
    <section style={{ marginBottom: 36 }}>
      <h2 style={{
        fontSize: 11, fontWeight: 700, textTransform: 'uppercase',
        letterSpacing: '0.22em', color: 'rgba(100,168,200,0.75)',
        marginBottom: 12, paddingBottom: 10,
        borderBottom: '1px solid rgba(100,168,200,0.1)',
      }}>
        {title}
      </h2>
      <div style={{ fontSize: 14, lineHeight: 1.8, color: 'rgba(255,255,255,0.48)' }}>
        {children}
      </div>
    </section>
  )
}

export default function PrivacyPolicyPage() {
  const { t } = useTranslation('privacy')
  const sections = [
    ['s1', ['p1', 'p2']],
    ['s2', ['p1', 'p2', 'p3']],
    ['s3', ['p1', 'p2', 'p3', 'p4']],
    ['s4', ['p1', 'p2', 'p3']],
    ['s5', ['p1', 'p2', 'p3', 'p4', 'p5']],
    ['s6', ['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7', 'p8', 'p9']],
    ['s7', ['p1', 'p2']],
    ['s8', ['p1', 'p2', 'p3']],
    ['s9', ['p1', 'p2', 'p3']],
  ]

  return (
    <div className="min-h-svh">

      {/* Hero */}
      <div style={{ position: 'relative', overflow: 'hidden', paddingTop: 120, paddingBottom: 56 }}>
        {/* Radial glow */}
        <div style={{
          position: 'absolute', top: -80, left: '50%', transform: 'translateX(-50%)',
          width: 800, height: 480,
          background: 'radial-gradient(ellipse at 50% 10%, rgba(44,83,100,0.55) 0%, transparent 65%)',
          pointerEvents: 'none',
        }} />

        {/* Title block */}
        <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', padding: '0 24px' }}>
          <p style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.35em', textTransform: 'uppercase', color: 'rgba(100,168,200,0.5)', marginBottom: 14 }}>
            {t('meta.eyebrow')}
          </p>
          <h1 style={{ fontSize: 'clamp(32px, 5.5vw, 56px)', fontWeight: 900, color: '#fff', textTransform: 'uppercase', letterSpacing: '-1px', lineHeight: 1, marginBottom: 20 }}>
            {t('meta.title')}
          </h1>
          <div style={{
            width: 56, height: 3,
            background: 'linear-gradient(90deg, rgba(100,168,200,0.9), rgba(44,83,100,0.2))',
            borderRadius: 2, margin: '0 auto 18px',
          }} />
          <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.22)', letterSpacing: '0.06em' }}>
            {t('meta.lastUpdated')}
          </p>
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: 840, margin: '0 auto', padding: '0 24px 80px' }}>
        <div style={{
          background: 'rgba(10,22,32,0.55)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          border: '1px solid rgba(100,168,200,0.08)',
          borderRadius: 16,
          padding: 'clamp(28px, 5vw, 48px)',
          marginBottom: 20,
        }}>
          {sections.map(([section, paragraphs]) => (
            <Section key={section} title={t(`${section}.heading`)}>
              {paragraphs.map((paragraph, index) => (
                <p key={paragraph} style={{ marginTop: index === 0 ? 0 : 10, marginBottom: 0 }}>
                  {t(`${section}.${paragraph}`)}
                </p>
              ))}
            </Section>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <Link
            to="/terms"
            style={{ fontSize: 12, color: 'rgba(100,168,200,0.5)', textDecoration: 'none', letterSpacing: '0.04em' }}
            onMouseEnter={e => { e.currentTarget.style.color = 'rgba(100,168,200,0.85)' }}
            onMouseLeave={e => { e.currentTarget.style.color = 'rgba(100,168,200,0.5)' }}
          >
            {t('meta.termsLink')}
          </Link>
        </div>
      </div>
    </div>
  )
}
