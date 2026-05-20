import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import blog from '../../assets/Blog.webp'
import calendar from '../../assets/Calendar.webp'
import standings from '../../assets/Standings.webp'
import liveTiming from '../../assets/LiveTiming.webp'
import travelGuide from '../../assets/TravelGuideGrandPrix.webp'
import profilePage from '../../assets/ProfilePage.webp'
import AuthRequiredModal from '../ui/AuthRequiredModal'

function ImageCard({ image, title, subtitle, align = 'left', className = '', to, onClick }) {
  const inner = (
    <div className={`relative overflow-hidden rounded-xl group cursor-pointer ${className}`}>
      <img
        src={image}
        alt={title}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0.8) 20%, rgba(0,0,0,0.3) 40%, transparent 60%)' }}
      />
      <div
        className={`absolute bottom-0 z-10 pb-4 ${
          align === 'right' ? 'right-0 pr-4 text-right' : 'left-0 pl-4 text-left'
        }`}
      >
        <p className="text-white/45 text-[9px] uppercase tracking-[3px] mb-[3px] font-semibold">
          {subtitle}
        </p>
        <h3 className="text-white text-[13px] font-bold leading-snug tracking-wide">
          {title}
        </h3>
      </div>
    </div>
  )

  if (onClick) return <button onClick={onClick} style={{ display: 'block', background: 'none', border: 'none', padding: 0, width: '100%', textAlign: 'left' }}>{inner}</button>
  return to ? <Link to={to}>{inner}</Link> : inner
}

export default function GallerySection() {
  const [showAuthModal, setShowAuthModal] = useState(false)
  const navigate = useNavigate()
  const { t } = useTranslation('common')

  const CARDS = [
    { id: 1, image: blog,        title: t('landing.cards.blog.title'),        subtitle: t('landing.cards.blog.subtitle'),        align: 'left',  to: '/blog' },
    { id: 2, image: calendar,    title: t('landing.cards.calendar.title'),    subtitle: t('landing.cards.calendar.subtitle'),    align: 'right', to: '/calendar' },
    { id: 3, image: standings,   title: t('landing.cards.standings.title'),   subtitle: t('landing.cards.standings.subtitle'),   align: 'left',  to: '/championship' },
    { id: 4, image: liveTiming,  title: t('landing.cards.liveTiming.title'), subtitle: t('landing.cards.liveTiming.subtitle'), align: 'right', to: '/live-timing' },
    { id: 5, image: travelGuide, title: t('landing.cards.travelGuide.title'), subtitle: t('landing.cards.travelGuide.subtitle'), align: 'left',  to: '/travel-guide' },
  ]

  const [c1, c2, c3, c4, c5] = CARDS

  const handleLiveTimingClick = () => {
    if (localStorage.getItem('userId')) {
      navigate('/live-timing')
    } else {
      setShowAuthModal(true)
    }
  }

  return (
    <>
      {showAuthModal && (
        <AuthRequiredModal
          onClose={() => setShowAuthModal(false)}
          onNavigate={navigate}
        />
      )}
      <section className="pt-16 sm:pt-4 pb-4 px-6">

        <div className="max-w-[620px] mx-auto mb-3">
          <p className="text-[#5b8fa8] text-[12px] uppercase tracking-[4px]">{t('landing.whereNext')}</p>
        </div>

        <div className="max-w-[620px] mx-auto">

          <div className="flex flex-col sm:flex-row gap-3 mb-3">

            {/* Left column */}
            <div className="flex flex-col gap-3 flex-1">
              <ImageCard {...c1} className="h-[200px] sm:h-[215px]" />
              <ImageCard {...c2} className="h-[200px] sm:h-[390px]" />
            </div>

            {/* Right column */}
            <div className="flex flex-col gap-3 flex-1">
              <ImageCard {...c3} className="h-[200px] sm:h-[390px]" />
              <ImageCard {...c4} className="h-[200px] sm:h-[215px]" onClick={handleLiveTimingClick} />
            </div>

          </div>

          {/* Card 5 — full-width horizontal strip, flush with the block above */}
          <ImageCard {...c5} className="w-full h-[200px] sm:h-[128px]" />

          {/* Profile card — mobile only, always last */}
          <div className="sm:hidden mt-3">
            <ImageCard
              image={profilePage}
              title={t('landing.cards.profile.title')}
              subtitle={t('landing.cards.profile.subtitle')}
              align="right"
              className="w-full h-[200px]"
              to="/profile"
            />
          </div>

        </div>
      </section>
    </>
  )
}
