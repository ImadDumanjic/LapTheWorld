import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { Globe } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { logout } from '../../services/authService'
import { useAudio } from '../../context/AudioContext'
import AuthRequiredModal from '../ui/AuthRequiredModal'

const BlogIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
  </svg>
)
const StandingsIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>
  </svg>
)
const CalendarIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
  </svg>
)
const TimingIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
  </svg>
)
const TravelIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
  </svg>
)
const ProfileIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
  </svg>
)

const PlayIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <polygon points="5 3 19 12 5 21 5 3" />
  </svg>
)
const PauseIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <rect x="6" y="4" width="4" height="16" rx="1" />
    <rect x="14" y="4" width="4" height="16" rx="1" />
  </svg>
)

const LANGS = [
  { code: 'en', label: 'EN', flagCode: 'gb', flagAlt: 'United Kingdom flag' },
  { code: 'bs', label: 'BS', flagCode: 'ba', flagAlt: 'Bosnia and Herzegovina flag' },
]

// Uses transform-box: fill-box so each bar rotates around its own center
function MenuIcon({ open }) {
  const bar = {
    transformBox: 'fill-box',
    transformOrigin: 'center',
    transition: 'transform 0.28s ease, opacity 0.2s ease',
  }
  return (
    <svg
      width="20" height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
      style={{ display: 'block', overflow: 'visible' }}
    >
      {/* Top bar → top arm of X */}
      <rect
        x="3" y="11.1" width="18" height="1.8" rx="0.9"
        style={{
          ...bar,
          transform: open ? 'rotate(45deg)' : 'translateY(-4px)',
        }}
      />
      {/* Middle bar → fades out */}
      <rect
        x="3" y="11.1" width="18" height="1.8" rx="0.9"
        style={{
          ...bar,
          opacity: open ? 0 : 1,
        }}
      />
      {/* Bottom bar → bottom arm of X */}
      <rect
        x="3" y="11.1" width="18" height="1.8" rx="0.9"
        style={{
          ...bar,
          transform: open ? 'rotate(-45deg)' : 'translateY(4px)',
        }}
      />
    </svg>
  )
}

export default function Header() {
  const [open, setOpen]                   = useState(false)
  const [hoverMenu, setHoverMenu]         = useState(false)
  const [hoverAudio, setHoverAudio]       = useState(false)
  const [hoverLang, setHoverLang]         = useState(false)
  const [langOpen, setLangOpen]           = useState(false)
  const [visible, setVisible]             = useState(true)
  const [showAuthModal, setShowAuthModal] = useState(false)
  const lastScrollY                       = useRef(0)
  const navigate                          = useNavigate()
  const { pathname }                      = useLocation()
  const { t, i18n }                       = useTranslation()
  const isAdmin                           = pathname === '/admin'
  const isTravelGuide                     = /^\/travel-guide\/.+/.test(pathname)
  const isLegal                           = pathname === '/privacy' || pathname === '/terms'
  const isLoggedIn                        = !!localStorage.getItem('userId')
  const { isPlaying, toggle }             = useAudio()

  const NAV_ITEMS = [
    { label: t('nav.blog'),        to: '/blog',         icon: <BlogIcon /> },
    { label: t('nav.standings'),   to: '/championship', icon: <StandingsIcon /> },
    { label: t('nav.calendar'),    to: '/calendar',     icon: <CalendarIcon /> },
    { label: t('nav.liveTiming'),  to: '/live-timing',  icon: <TimingIcon />, protected: true },
    { label: t('nav.travelGuide'), to: '/travel-guide', icon: <TravelIcon /> },
    { label: t('nav.profile'),     to: '/profile',      icon: <ProfileIcon />, authRequired: true },
  ]

  const handleLogout = () => {
    setOpen(false)
    logout()
    navigate('/auth')
  }

  useEffect(() => {
    const onScroll = () => {
      const current = window.scrollY

      if (current <= 20) {
        // Always show when near the top
        setVisible(true)
      } else if (current > lastScrollY.current) {
        // Scrolling down — hide and close menu
        setVisible(false)
        setOpen(false)
      } else {
        // Scrolling up — reveal
        setVisible(true)
      }

      lastScrollY.current = current
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
    {showAuthModal && (
      <AuthRequiredModal
        onClose={() => setShowAuthModal(false)}
        onNavigate={navigate}
      />
    )}
    <header
      className="fixed top-0 left-0 right-0 z-50 pointer-events-none"
      style={{
        paddingTop: 20,
        transform: visible ? 'translateY(0)' : 'translateY(-130%)',
        opacity: visible ? 1 : 0,
        transition: 'transform 0.4s ease, opacity 0.35s ease',
      }}
    >
      {/* Shared container — matches all page content: px-6 sm:px-12 outer → max-w-[1200px] inner */}
      <div className="px-6 sm:px-12">
      <div className="relative max-w-[1200px] mx-auto pointer-events-auto">

        {/* Pill navbar */}
        <div
          className="flex items-center justify-between"
          style={{
            background: isAdmin ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.08)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: isAdmin ? '1px solid rgba(0,0,0,0.08)' : '1px solid rgba(255,255,255,0.1)',
            borderRadius: 22,
            boxShadow: isAdmin
              ? '0 4px 20px rgba(0,0,0,0.08)'
              : '0 8px 32px rgba(0,0,0,0.35), 0 1px 0 rgba(255,255,255,0.06) inset',
            padding: '9px 9px 9px 16px',
          }}
        >
          {/* Logo */}
          <Link to="/landing" className="select-none flex-shrink-0">
            <img src="/LapTheWorld.webp" alt="Lap The World" loading="eager" decoding="async" style={{ height: 55, width: 'auto' }} />
          </Link>

          {/* Right side: optional audio button + hamburger / admin logout */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>

            {/* Back link — visible only on legal pages */}
            {isLegal && (
              <Link
                to="/landing"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 5,
                  fontSize: 11,
                  color: 'rgba(100,168,200,0.55)',
                  textDecoration: 'none',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  padding: '6px 10px',
                  transition: 'color 0.2s ease',
                }}
                onMouseEnter={e => { e.currentTarget.style.color = 'rgba(100,168,200,0.9)' }}
                onMouseLeave={e => { e.currentTarget.style.color = 'rgba(100,168,200,0.55)' }}
              >
                {t('nav.back')}
              </Link>
            )}

            {/* Play/pause — visible only on individual travel guide pages */}
            {isTravelGuide && !isAdmin && (
              <button
                aria-label={isPlaying ? t('nav.pauseAudio') : t('nav.playAudio')}
                onClick={toggle}
                onMouseEnter={() => setHoverAudio(true)}
                onMouseLeave={() => setHoverAudio(false)}
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  border: '1px solid rgba(0,210,255,0.3)',
                  cursor: 'pointer',
                  transition: 'transform 0.2s ease, filter 0.2s ease, background 0.2s ease',
                  background: isPlaying
                    ? 'rgba(0,210,255,0.18)'
                    : hoverAudio
                      ? 'rgba(0,210,255,0.12)'
                      : 'rgba(0,210,255,0.06)',
                  transform: hoverAudio ? 'scale(1.05)' : 'scale(1)',
                  filter: hoverAudio ? 'brightness(1.3)' : 'brightness(1)',
                  color: '#00D2FF',
                }}
              >
                {isPlaying ? <PauseIcon /> : <PlayIcon />}
              </button>
            )}

            {/* Globe language switcher — hidden on admin page */}
            {!isAdmin && (
              <div style={{ position: 'relative' }}>
                <button
                  aria-label={t('nav.changeLanguage')}
                  onClick={() => setLangOpen(v => !v)}
                  onMouseEnter={() => setHoverLang(true)}
                  onMouseLeave={() => setHoverLang(false)}
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    border: '1px solid rgba(255,255,255,0.08)',
                    cursor: 'pointer',
                    transition: 'transform 0.2s ease, filter 0.2s ease, background 0.2s ease',
                    background: langOpen
                      ? 'rgba(255,255,255,0.14)'
                      : hoverLang
                        ? 'rgba(255,255,255,0.12)'
                        : 'rgba(255,255,255,0.07)',
                    transform: hoverLang ? 'scale(1.05)' : 'scale(1)',
                    filter: hoverLang ? 'brightness(1.4)' : 'brightness(1)',
                    color: 'rgba(255,255,255,0.8)',
                  }}
                >
                  <Globe size={16} strokeWidth={2} />
                </button>

                {langOpen && (
                  <div
                    style={{
                      position: 'absolute',
                      top: 'calc(100% + 8px)',
                      right: 0,
                      background: 'rgba(10,22,30,0.95)',
                      backdropFilter: 'blur(20px)',
                      WebkitBackdropFilter: 'blur(20px)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      borderRadius: 12,
                      overflow: 'hidden',
                      boxShadow: '0 8px 28px rgba(0,0,0,0.4)',
                    }}
                  >
                    {LANGS.map(({ code, label, flagCode, flagAlt }) => (
                      <button
                        key={code}
                        onClick={() => { i18n.changeLanguage(code); setLangOpen(false) }}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 9,
                          width: '100%',
                          padding: '10px 18px',
                          fontSize: 11,
                          letterSpacing: '2px',
                          textTransform: 'uppercase',
                          color: i18n.language?.startsWith(code) ? '#fff' : 'rgba(255,255,255,0.55)',
                          background: i18n.language?.startsWith(code) ? 'rgba(44,83,100,0.3)' : 'transparent',
                          border: 'none',
                          cursor: 'pointer',
                          fontFamily: 'inherit',
                          textAlign: 'left',
                          transition: 'color 0.2s ease, background 0.2s ease',
                          whiteSpace: 'nowrap',
                        }}
                        onMouseEnter={e => { if (!i18n.language?.startsWith(code)) { e.currentTarget.style.color = '#fff'; e.currentTarget.style.background = 'rgba(255,255,255,0.05)' } }}
                        onMouseLeave={e => { if (!i18n.language?.startsWith(code)) { e.currentTarget.style.color = 'rgba(255,255,255,0.55)'; e.currentTarget.style.background = 'transparent' } }}
                      >
                        <img
                          src={`https://flagcdn.com/w40/${flagCode}.png`}
                          srcSet={`https://flagcdn.com/w80/${flagCode}.png 2x`}
                          alt={flagAlt}
                          loading="lazy"
                          decoding="async"
                          style={{
                            width: 18,
                            height: 12,
                            borderRadius: 2,
                            objectFit: 'cover',
                            boxShadow: '0 0 0 1px rgba(255,255,255,0.18)',
                            flexShrink: 0,
                          }}
                        />
                        {label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Admin: red logout button */}
            {isAdmin ? (
              <button
                onClick={handleLogout}
                style={{
                  height: 44,
                  borderRadius: 12,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  paddingLeft: 20,
                  paddingRight: 20,
                  cursor: 'pointer',
                  border: 'none',
                  background: '#ef4444',
                  color: '#fff',
                  fontSize: 11,
                  fontFamily: 'inherit',
                  letterSpacing: '2px',
                  textTransform: 'uppercase',
                  fontWeight: 600,
                  transition: 'background 0.2s ease',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = '#dc2626' }}
                onMouseLeave={e => { e.currentTarget.style.background = '#ef4444' }}
              >
                {t('nav.logOut')}
              </button>
            ) : (
              /* Hamburger menu button */
              <button
                aria-label={t('nav.toggleMenu')}
                onClick={() => setOpen(v => !v)}
                onMouseEnter={() => setHoverMenu(true)}
                onMouseLeave={() => setHoverMenu(false)}
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  border: '1px solid rgba(255,255,255,0.08)',
                  cursor: 'pointer',
                  transition: 'transform 0.2s ease, filter 0.2s ease, background 0.2s ease',
                  background: open
                    ? 'rgba(255,255,255,0.14)'
                    : hoverMenu
                      ? 'rgba(255,255,255,0.12)'
                      : 'rgba(255,255,255,0.07)',
                  transform: hoverMenu ? 'scale(1.05)' : 'scale(1)',
                  filter: hoverMenu ? 'brightness(1.4)' : 'brightness(1)',
                  color: 'rgba(255,255,255,0.8)',
                }}
              >
                <MenuIcon open={open} />
              </button>
            )}

          </div>
        </div>

        {/* Dropdown — hidden on admin page */}
        {!isAdmin && <nav
          style={{
            position: 'absolute',
            top: 'calc(100% + 8px)',
            right: 0,
            minWidth: 200,
            background: 'rgba(10, 22, 30, 0.65)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: 16,
            boxShadow: '0 12px 40px rgba(0,0,0,0.4)',
            overflow: 'hidden',
            transformOrigin: 'top right',
            transform: open ? 'scaleY(1)' : 'scaleY(0)',
            opacity: open ? 1 : 0,
            pointerEvents: open ? 'auto' : 'none',
            transition: 'transform 0.25s ease, opacity 0.2s ease',
          }}
        >
          {NAV_ITEMS.map(({ label, to, icon, protected: isProtected, authRequired }) => {
            if (authRequired && !isLoggedIn) return null
            const navStyle = {
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '12px 20px',
              fontSize: 11,
              letterSpacing: '3px',
              textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.65)',
              textDecoration: 'none',
              borderBottom: '1px solid rgba(255,255,255,0.05)',
              transition: 'color 0.2s ease, background 0.2s ease',
              cursor: 'pointer',
            }
            const hoverIn  = e => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.background = 'rgba(255,255,255,0.05)' }
            const hoverOut = e => { e.currentTarget.style.color = 'rgba(255,255,255,0.65)'; e.currentTarget.style.background = 'transparent' }

            if (isProtected && !isLoggedIn) {
              return (
                <button
                  key={label}
                  onClick={() => { setOpen(false); setShowAuthModal(true) }}
                  style={{ ...navStyle, background: 'transparent', border: 'none', width: '100%', textAlign: 'left', fontFamily: 'inherit' }}
                  onMouseEnter={hoverIn}
                  onMouseLeave={hoverOut}
                >
                  {icon}
                  {label}
                </button>
              )
            }

            return (
              <Link
                key={label}
                to={to}
                onClick={() => setOpen(false)}
                style={navStyle}
                onMouseEnter={hoverIn}
                onMouseLeave={hoverOut}
              >
                {icon}
                {label}
              </Link>
            )
          })}

          {/* Logout — authenticated users only */}
          {isLoggedIn && <button
            onClick={handleLogout}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              width: '100%',
              padding: '12px 20px',
              fontSize: 11,
              letterSpacing: '3px',
              textTransform: 'uppercase',
              color: 'rgba(220,80,80,0.7)',
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              fontFamily: 'inherit',
              textAlign: 'left',
              transition: 'color 0.2s ease, background 0.2s ease',
            }}
            onMouseEnter={e => { e.currentTarget.style.color = 'rgba(255,120,120,0.95)'; e.currentTarget.style.background = 'rgba(200,50,50,0.08)' }}
            onMouseLeave={e => { e.currentTarget.style.color = 'rgba(220,80,80,0.7)'; e.currentTarget.style.background = 'transparent' }}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
              <polyline points="16 17 21 12 16 7"/>
              <line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
            {t('nav.logOut')}
          </button>}
        </nav>}

      </div>
      </div>
    </header>
    </>
  )
}
