import { useEffect, useRef } from 'react'
import './IntroSection.css'
import cardImageCleaning from '../assets/intro-card-cleaning.webp'
import cardImageAssistant from '../assets/intro-card-assistant.webp'
import cardImageQuality from '../assets/intro-card-quality.webp'
import cardImageEnvironments from '../assets/intro-card-environments.webp'

const introCards = [
  {
    text: 'To completely take over the hard work of cleaning',
    image: cardImageCleaning,
    imageFit: 'bottom',
  },
  {
    text: 'To give you a reliable assistant that understands you',
    image: cardImageAssistant,
  },
  {
    text: 'To deliver consistent quality without constant supervision',
    image: cardImageQuality,
  },
  {
    text: 'To redefine how clean environments are maintained',
    image: cardImageEnvironments,
  },
]

const introTitle =
  'We wanted to create an innovative and autonomous cleaning robot for commercial spaces'

const desktopCards = [
  {
    text: 'To completely take over the hard work of cleaning',
    image: cardImageCleaning,
    imageFit: 'bottom',
    position: 'intro__desktop-card--cleaning',
  },
  {
    text: 'To give you a reliable assistant that understands you',
    image: cardImageAssistant,
    position: 'intro__desktop-card--assistant',
  },
  {
    text: 'To deliver consistent quality without constant supervision',
    image: cardImageQuality,
    position: 'intro__desktop-card--quality',
  },
  {
    text: 'To redefine how clean environments are maintained',
    image: cardImageEnvironments,
    position: 'intro__desktop-card--environments',
  },
]

function IntroCard({
  text,
  image,
  imageFit,
  className = '',
}: {
  text: string
  image: string
  imageFit?: string
  className?: string
}) {
  return (
    <article className={`intro__card${className ? ` ${className}` : ''}`}>
      <img
        className={`intro__card-image${imageFit === 'bottom' ? ' intro__card-image--bottom' : ''}`}
        src={image}
        alt=""
      />
      <p className="intro__card-text">{text}</p>
    </article>
  )
}

function IntroSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const desktopQuery = window.matchMedia('(min-width: 1024px)')
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const section = sectionRef.current
    if (!section) return

    let frame = 0
    const updateScene = () => {
      frame = 0
      if (!desktopQuery.matches || reducedMotionQuery.matches) return

      const start = window.scrollY + section.getBoundingClientRect().top
      const scrollRange = Math.max(1, section.offsetHeight - window.innerHeight)
      const scrollOffset = window.scrollY - start
      const progress = Math.min(1, Math.max(0, scrollOffset / scrollRange))
      section.style.setProperty('--intro-scene-opacity', scrollOffset >= 0 ? '1' : '0')

      const titleTimelineProgress = progress + 0.16
      const titleOpacity = Math.min(1, Math.max(0, (titleTimelineProgress - 0.16) / 0.08))
      const titleProgress = Math.min(1, Math.max(0, (titleTimelineProgress - 0.18) / 0.07))
      const cardsProgress = Math.min(1, Math.max(0, (progress - 0.25) / 0.75))

      section.style.setProperty('--intro-title-opacity', String(titleOpacity))
      section.style.setProperty(
        '--intro-title-scale',
        String(44 / 72 + (1 - 44 / 72) * titleProgress),
      )

      const cards = section.querySelector<HTMLElement>('.intro__desktop-cards')
      cards?.style.setProperty('--cards-y', `${window.innerHeight * (1 - 2.22 * cardsProgress)}px`)
    }

    const scheduleUpdate = () => {
      if (frame) return
      frame = window.requestAnimationFrame(updateScene)
    }

    scheduleUpdate()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    desktopQuery.addEventListener('change', scheduleUpdate)
    reducedMotionQuery.addEventListener('change', scheduleUpdate)

    return () => {
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      desktopQuery.removeEventListener('change', scheduleUpdate)
      reducedMotionQuery.removeEventListener('change', scheduleUpdate)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <section className="intro" id="about-sparkx" ref={sectionRef} aria-label="Introduction">
      <div className="intro__desktop-scene" aria-labelledby="intro-title-desktop">
        <h2 className="intro__title intro__desktop-title" id="intro-title-desktop">
          {introTitle}
        </h2>
        <div className="intro__desktop-cards">
          {desktopCards.map(({ position, ...card }) => (
            <IntroCard
              key={card.text}
              {...card}
              className={`intro__card--desktop ${position}`}
            />
          ))}
        </div>
      </div>

      <div className="intro__responsive-layout">
        <h2 className="intro__title intro__responsive-title">{introTitle}</h2>
        <div className="intro__cards" aria-label="Our goals">
          {introCards.map((card) => (
            <IntroCard key={card.text} {...card} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default IntroSection
