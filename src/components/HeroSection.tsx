import { useEffect, useRef, useState } from 'react'
import './HeroSection.css'
import heroVideo from '../assets/video-hero-section.mp4'
import preloaderMark10 from '../assets/preloader-mark-10.svg'
import preloaderMark20 from '../assets/preloader-mark-20.svg'
import preloaderMark30 from '../assets/preloader-mark-30.svg'
import preloaderMark40 from '../assets/preloader-mark-40.svg'
import preloaderMark50 from '../assets/preloader-mark-50.svg'
import preloaderMark60 from '../assets/preloader-mark-60.svg'
import preloaderMark70 from '../assets/preloader-mark-70.svg'
import preloaderMark80 from '../assets/preloader-mark-80.svg'
import preloaderMark90 from '../assets/preloader-mark-90.svg'
import preloaderMark100 from '../assets/preloader-mark-100.svg'
import buttonArrow from '../assets/button-arrow.svg'
import buttonArrowM from '../assets/button-arrow-mobile.svg'
import buttonArrowHover from '../assets/button-arrow-hover.svg'
import logoDesktopSymbol from '../assets/logo-desktop-symbol.svg'
import logoDesktopText from '../assets/logo-desktop-text.svg'
import logoTabletSymbol from '../assets/logo-tablet-symbol.svg'
import logoTabletMenuSymbol from '../assets/logo-tablet-menu-symbol.svg'
import logoTabletText from '../assets/logo-tablet-text.svg'
import logoTabletMenuText from '../assets/logo-tablet-menu-text.svg'
import logoMobileHeaderSymbol from '../assets/logo-mobile-header-symbol.svg'
import logoMobileHeaderText from '../assets/logo-mobile-header-text.svg'
import logoMobileMenuSymbol from '../assets/logo-mobile-menu-symbol.svg'
import logoMobileMenuText from '../assets/logo-mobile-menu-text.svg'
import tabletMenuIcon from '../assets/icon-tablet-menu.svg'
import tabletCloseIcon from '../assets/icon-tablet-close.svg'
import mobileMenuIcon from '../assets/icon-mobile-menu.svg'
import mobileCloseIcon from '../assets/icon-mobile-close.svg'

const preloaderMarks = [
  preloaderMark10,
  preloaderMark20,
  preloaderMark30,
  preloaderMark40,
  preloaderMark50,
  preloaderMark60,
  preloaderMark70,
  preloaderMark80,
  preloaderMark90,
  preloaderMark100,
]

function Brand({ menuOpen = false }: { menuOpen?: boolean }) {
  return (
    <a className="hero__brand" href="#top" aria-label="Sparkx — на главную">
      <span className="hero__brand-logo hero__brand-logo--wide" aria-hidden="true">
        <img
          className="hero__brand-symbol"
          src={logoDesktopSymbol}
          alt=""
        />
        <img className="hero__brand-text" src={logoDesktopText} alt="" />
      </span>
      <span
        className="hero__brand-logo hero__brand-logo--tablet"
        aria-hidden="true"
      >
        <img
          className="hero__brand-symbol"
          src={menuOpen ? logoTabletMenuSymbol : logoTabletSymbol}
          alt=""
        />
        <img
          className="hero__brand-text"
          src={menuOpen ? logoTabletMenuText : logoTabletText}
          alt=""
        />
      </span>
      <span
        className="hero__brand-logo hero__brand-logo--mobile"
        aria-hidden="true"
      >
        <img
          className="hero__brand-symbol"
          src={menuOpen ? logoMobileMenuSymbol : logoMobileHeaderSymbol}
          alt=""
        />
        <img
          className="hero__brand-text"
          src={menuOpen ? logoMobileMenuText : logoMobileHeaderText}
          alt=""
        />
      </span>
    </a>
  )
}

function RequestDemo({ className = '' }: { className?: string }) {
  return (
    <a className={`hero__demo${className ? ` ${className}` : ''}`} href="#contact">
      Request a demo
    </a>
  )
}

function MenuButton({
  onClick,
  expanded,
}: {
  onClick: () => void
  expanded: boolean
}) {
  return (
    <button
      className="hero__menu"
      type="button"
      aria-label="Открыть меню"
      aria-expanded={expanded}
      aria-controls="responsive-menu"
      onClick={onClick}
    >
      <img className="hero__menu-icon hero__menu-icon--tablet" src={tabletMenuIcon} alt="" />
      <img className="hero__menu-icon hero__menu-icon--mobile" src={mobileMenuIcon} alt="" />
      <span />
      <span />
      <span />
    </button>
  )
}

function ResponsiveMenu({ onClose }: { onClose: () => void }) {
  return (
    <div className="hero__tablet-menu" id="responsive-menu">
      <div className="hero__tablet-menu-header">
        <Brand menuOpen />
        <button
          className="hero__tablet-menu-close"
          type="button"
          aria-label="Закрыть меню"
          onClick={onClose}
        >
          <img className="hero__tablet-menu-close-icon--tablet" src={tabletCloseIcon} alt="" />
          <img className="hero__tablet-menu-close-icon--mobile" src={mobileCloseIcon} alt="" />
        </button>
        <RequestDemo className="hero__tablet-menu-demo" />
      </div>
      <nav className="hero__tablet-menu-nav" aria-label="Основная навигация">
        <div className="hero__tablet-menu-group">
          <a href="#about-sparkx" onClick={onClose}>About Sparkx</a>
          <div className="hero__tablet-menu-submenu">
            <a href="#advantages" onClick={onClose}>Advantages</a>
            <a href="#components" onClick={onClose}>Components</a>
            <a href="#workstation" onClick={onClose}>Workstation</a>
            <a href="#tech-specs" onClick={onClose}>Tech specs</a>
            <a href="#app" onClick={onClose}>App</a>
          </div>
        </div>
        <div className="hero__tablet-menu-group hero__tablet-menu-group--secondary">
          <a href="#about-us" onClick={onClose}>About Us</a>
          <a href="#reviews" onClick={onClose}>Reviews</a>
          <a href="#faq" onClick={onClose}>FAQ</a>
        </div>
        <RequestDemo className="hero__mobile-menu-demo" />
      </nav>
    </div>
  )
}

function DesktopNav() {
  const [aboutOpen, setAboutOpen] = useState(false)

  return (
    <nav className="hero__nav" aria-label="Основная навигация">
      <div
        className={`hero__nav-group${aboutOpen ? ' is-open' : ''}`}
        onMouseEnter={() => setAboutOpen(true)}
        onMouseLeave={() => setAboutOpen(false)}
        onFocus={() => setAboutOpen(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            setAboutOpen(false)
          }
        }}
        onKeyDown={(event) => {
          if (event.key === 'Escape') setAboutOpen(false)
        }}
      >
        <button
          className="hero__nav-link hero__nav-link--about"
          type="button"
          aria-expanded={aboutOpen}
          aria-controls={aboutOpen ? 'about-sparkx-menu' : undefined}
          onClick={() => setAboutOpen(true)}
        >
          About Sparkx
          <svg viewBox="0 0 12 12" aria-hidden="true">
            <path d="m3 4.5 3 3 3-3" />
          </svg>
        </button>
        {aboutOpen && (
          <div className="hero__dropdown" id="about-sparkx-menu">
            <a className="hero__dropdown-link" href="#advantages">
              Advantages
            </a>
            <a className="hero__dropdown-link" href="#components">
              Components
            </a>
            <a className="hero__dropdown-link" href="#workstation">
              Workstation
            </a>
            <a className="hero__dropdown-link" href="#tech-specs">
              Tech specs
            </a>
            <a className="hero__dropdown-link" href="#app">
              App
            </a>
          </div>
        )}
      </div>
      <a href="#about-us" className="hero__nav-link">
        About Us
      </a>
      <a href="#reviews" className="hero__nav-link">
        Reviews
      </a>
      <a href="#faq" className="hero__nav-link">
        FAQ
      </a>
    </nav>
  )
}

function LearnMoreButton() {
  return (
    <a className="hero__learn-more" href="#about">
      <span>Learn more</span>
      <img
        className="hero__learn-more-icon hero__learn-more-icon--default"
        src={buttonArrow}
        alt=""
        aria-hidden="true"
      />
      <img
        className="hero__learn-more-icon hero__learn-more-icon--hover"
        src={buttonArrowHover}
        alt=""
        aria-hidden="true"
      />
      <img
        className="hero__learn-more-icon-small hero__learn-more-icon-small--default"
        src={buttonArrowM}
        alt=""
        aria-hidden="true"
      />
      <img
        className="hero__learn-more-icon-small hero__learn-more-icon-small--hover"
        src={buttonArrowHover}
        alt=""
        aria-hidden="true"
      />
    </a>
  )
}

function HeroSection() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [progress, setProgress] = useState(10)
  const [introStarted, setIntroStarted] = useState(false)
  const [progressFinished, setProgressFinished] = useState(false)
  const [videoReady, setVideoReady] = useState(false)
  const [preloaderVisible, setPreloaderVisible] = useState(true)
  const [videoShouldPlay, setVideoShouldPlay] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setProgress(100)
      setIntroStarted(true)
      setPreloaderVisible(false)
      setVideoShouldPlay(true)
      return
    }

    let currentProgress = 10
    const progressTimer = window.setInterval(() => {
      currentProgress = Math.min(currentProgress + 10, 100)
      setProgress(currentProgress)

      if (currentProgress === 100) {
        window.clearInterval(progressTimer)
        setProgressFinished(true)
      }
    }, 180)

    return () => {
      window.clearInterval(progressTimer)
    }
  }, [])

  useEffect(() => {
    if (!progressFinished || !videoReady || introStarted) return
    const revealTimer = window.setTimeout(() => setIntroStarted(true), 200)
    return () => window.clearTimeout(revealTimer)
  }, [progressFinished, videoReady, introStarted])

  useEffect(() => {
    if (!introStarted) return

    const hidePreloaderTimer = window.setTimeout(() => setPreloaderVisible(false), 760)
    const startVideoTimer = window.setTimeout(() => setVideoShouldPlay(true), 2420)

    return () => {
      window.clearTimeout(hidePreloaderTimer)
      window.clearTimeout(startVideoTimer)
    }
  }, [introStarted])

  useEffect(() => {
    if (videoShouldPlay) {
      void videoRef.current?.play().catch(() => undefined)
    }
  }, [videoShouldPlay])

  const preloaderMark = preloaderMarks[Math.max(0, Math.ceil(progress / 10) - 1)]

  return (
    <main className={`hero${introStarted ? ' hero--intro-started' : ''}`} id="top">
      {preloaderVisible && (
        <div
          className={`hero__preloader${introStarted ? ' hero__preloader--exiting' : ''}`}
          role="status"
          aria-label={`Загрузка ${progress}%`}
        >
          <div className="hero__preloader-mark-wrap">
            <img className="hero__preloader-mark" src={preloaderMark} alt="" />
          </div>
          <span className="hero__preloader-progress">{progress}%</span>
        </div>
      )}

      <div className="hero__visual" aria-hidden="true">
        <video
          ref={videoRef}
          className="hero__image"
          loop
          muted
          playsInline
          preload="auto"
          onLoadedData={() => setVideoReady(true)}
          onError={() => setVideoReady(true)}
          aria-hidden="true"
        >
          <source src={heroVideo} type="video/mp4" />
        </video>
        <div className="hero__shade" />
      </div>

      <header className={`hero__header${menuOpen ? ' hero__header--menu-open' : ''}`}>
        <Brand />
        <DesktopNav />
        <div className="hero__header-actions">
          <MenuButton
            expanded={menuOpen}
            onClick={() => {
              if (window.matchMedia('(max-width: 1023px)').matches) {
                setMenuOpen(true)
              }
            }}
          />
          <RequestDemo />
        </div>
      </header>

      {menuOpen && <ResponsiveMenu onClose={() => setMenuOpen(false)} />}

      <section className="hero__copy" aria-labelledby="hero-title">
        <div className="hero__text">
          <h1 className="hero__title" id="hero-title">
            <span className="hero__title-line">
              End-to-end automation without
            </span>{' '}
            <span className="hero__title-line">human intervention</span>
          </h1>
          <p className="hero__description">
            Intelligent commercial cleaning powered by advanced AI
          </p>
        </div>
        <LearnMoreButton />
      </section>
    </main>
  )
}

export default HeroSection
