import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react'
import { brandLogos, partnerLogos, siteConfig } from '../data/siteData'
import Reveal from './Reveal'

/**
 * Lightweight, Swiper-style carousel. Native scroll snap makes touch/trackpad swipes
 * feel natural, without introducing another JS dependency or risking the Vite build.
 */
function PartnerCarousel() {
  const trackRef = useRef(null)
  const [position, setPosition] = useState({ index: 1, previous: false, next: true, progress: 0 })

  const updatePosition = useCallback(() => {
    const track = trackRef.current
    if (!track) return
    const item = track.querySelector('.partner-logo')
    const width = item?.getBoundingClientRect().width || track.clientWidth
    const max = Math.max(0, track.scrollWidth - track.clientWidth)
    const offset = Math.max(0, track.scrollLeft)
    setPosition({
      index: Math.min(partnerLogos.length, 1 + Math.round(offset / Math.max(1, width))),
      previous: offset > 3,
      next: offset < max - 3,
      progress: max ? offset / max : 1,
    })
  }, [])

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    updatePosition()
    track.addEventListener('scroll', updatePosition, { passive: true })
    const resize = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updatePosition) : null
    resize?.observe(track)
    window.addEventListener('resize', updatePosition)
    return () => {
      track.removeEventListener('scroll', updatePosition)
      resize?.disconnect()
      window.removeEventListener('resize', updatePosition)
    }
  }, [updatePosition])

  const move = (direction) => {
    const track = trackRef.current
    if (!track) return
    const item = track.querySelector('.partner-logo')
    if (!item) return
    const nextLeft = track.scrollLeft + direction * item.getBoundingClientRect().width
    track.scrollTo({ left: nextLeft, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
  }

  const onKeyDown = (event) => {
    if (event.key === 'ArrowRight') { event.preventDefault(); move(1) }
    if (event.key === 'ArrowLeft') { event.preventDefault(); move(-1) }
  }

  return (
    <>
      <Reveal className="partner-strip__header partner-strip__header--carousel">
        <span>Production partners</span>
        <div className="partner-carousel__tools">
          <span className="partner-carousel__context">Collaboration network</span>
          <span className="partner-carousel__count" aria-live="off">
            {String(position.index).padStart(2, '0')} <i aria-hidden="true">/</i> {String(partnerLogos.length).padStart(2, '0')}
          </span>
          <div className="partner-carousel__actions" aria-label="Production partner carousel controls">
            <button type="button" className="partner-carousel__arrow" onClick={() => move(-1)} disabled={!position.previous} aria-label="Previous production partner">
              <ArrowLeft size={16} strokeWidth={1.8} aria-hidden="true" />
            </button>
            <button type="button" className="partner-carousel__arrow" onClick={() => move(1)} disabled={!position.next} aria-label="Next production partner">
              <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
            </button>
          </div>
        </div>
      </Reveal>
      <div
        className="partner-strip__logos partner-carousel__track"
        ref={trackRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="Production partners. Swipe or use the arrow buttons to explore."
        tabIndex={0}
        onKeyDown={onKeyDown}
      >
        {partnerLogos.map((partner, index) => (
          <div className="partner-logo" key={partner.alt} role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${partnerLogos.length}: ${partner.alt}`}>
            <span className="partner-logo__index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            {partner.url ? (
              <a className="partner-logo__plate partner-logo__plate--link" href={partner.url} target="_blank" rel="noopener noreferrer" aria-label={`${partner.alt} — opens external website`}>
                <img src={partner.src} alt={partner.alt} loading="lazy" decoding="async" />
                <ArrowUpRight className="partner-logo__launch" size={14} aria-hidden="true" />
              </a>
            ) : (
              <div className="partner-logo__plate"><img src={partner.src} alt={partner.alt} loading="lazy" decoding="async" /></div>
            )}
          </div>
        ))}
      </div>
      <div className="partner-carousel__rail" aria-hidden="true">
        <div className="partner-carousel__rail-fill" style={{ transform: `scaleX(${Math.max(.08, position.progress)})` }} />
      </div>
      <p className="partner-carousel__hint">Drag or swipe to explore <span aria-hidden="true">↗</span></p>
    </>
  )
}

function BrandCarousel() {
  const trackRef = useRef(null)
  const visibleRef = useRef(false)
  const interactingRef = useRef(false)
  const pauseUntilRef = useRef(0)
  const directionRef = useRef(1)
  const [playing, setPlaying] = useState(() => typeof window !== 'undefined' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [position, setPosition] = useState({ index: 1, previous: false, next: true, progress: 0 })

  const updatePosition = useCallback(() => {
    const track = trackRef.current
    const item = track?.querySelector('.brand-logo')
    if (!track || !item) return
    const width = item.getBoundingClientRect().width + parseFloat(window.getComputedStyle(track).columnGap || 0)
    const max = Math.max(0, track.scrollWidth - track.clientWidth)
    const offset = Math.max(0, track.scrollLeft)
    setPosition({
      index: Math.min(brandLogos.length, 1 + Math.round(offset / width)),
      previous: offset > 3,
      next: offset < max - 3,
      progress: max ? offset / max : 1,
    })
  }, [])

  useEffect(() => {
    const track = trackRef.current
    if (!track) return undefined
    updatePosition()
    track.addEventListener('scroll', updatePosition, { passive: true })
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updatePosition) : null
    observer?.observe(track)
    const visibility = typeof IntersectionObserver !== 'undefined' ? new IntersectionObserver(([entry]) => { visibleRef.current = entry.isIntersecting }, { threshold: .25 }) : null
    visibility?.observe(track)
    if (!visibility) visibleRef.current = true
    return () => { track.removeEventListener('scroll', updatePosition); observer?.disconnect(); visibility?.disconnect() }
  }, [updatePosition])

  const move = (direction) => {
    const track = trackRef.current
    const item = track?.querySelector('.brand-logo')
    if (!item) return
    pauseUntilRef.current = Date.now() + 5500
    directionRef.current = direction
    const step = item.getBoundingClientRect().width + parseFloat(window.getComputedStyle(track).columnGap || 0)
    track.scrollTo({ left: track.scrollLeft + direction * step, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
  }

  useEffect(() => {
    if (!playing) return undefined
    const timer = window.setInterval(() => {
      const track = trackRef.current
      const item = track?.querySelector('.brand-logo')
      if (!track || !item || !visibleRef.current || interactingRef.current || document.hidden || Date.now() < pauseUntilRef.current) return
      const max = track.scrollWidth - track.clientWidth
      if (max < 4) return
      if (track.scrollLeft >= max - 3) directionRef.current = -1
      else if (track.scrollLeft <= 3) directionRef.current = 1
      const step = item.getBoundingClientRect().width + parseFloat(window.getComputedStyle(track).columnGap || 0)
      track.scrollTo({ left: track.scrollLeft + directionRef.current * step, behavior: 'smooth' })
    }, 3800)
    return () => window.clearInterval(timer)
  }, [playing])

  return (
    <div className="brand-showcase" onPointerEnter={(event) => { if (event.pointerType === 'mouse' || event.pointerType === 'pen') interactingRef.current = true }} onPointerLeave={() => { interactingRef.current = false }} onFocusCapture={(event) => { interactingRef.current = !event.target.closest('.brand-carousel__autoplay') }} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) interactingRef.current = false }}>
      <Reveal className="brand-showcase__intro">
        <div className="brand-showcase__heading">
          <h2>Brands we work with</h2>
        </div>
        <div className="brand-showcase__aside">
          <span className="brand-showcase__context">Selected client relationships</span>
          <div className="brand-carousel__tools">
            <span className="brand-carousel__count" aria-live="off">{String(position.index).padStart(2, '0')} <i aria-hidden="true">/</i> {String(brandLogos.length).padStart(2, '0')}</span>
            <div className="brand-carousel__actions" aria-label="Brand carousel controls">
              <button type="button" className="brand-carousel__autoplay" onClick={() => setPlaying((value) => !value)} aria-label={playing ? 'Pause brand carousel autoplay' : 'Play brand carousel autoplay'} aria-pressed={playing}>{playing ? <Pause size={15} fill="currentColor" aria-hidden="true" /> : <Play size={15} fill="currentColor" aria-hidden="true" />}</button>
              <button type="button" onClick={() => move(-1)} disabled={!position.previous} aria-label="Previous brand"><ArrowLeft size={17} aria-hidden="true" /></button>
              <button type="button" onClick={() => move(1)} disabled={!position.next} aria-label="Next brand"><ArrowRight size={17} aria-hidden="true" /></button>
            </div>
          </div>
        </div>
      </Reveal>
      <div className="brand-strip__logos brand-carousel__track" ref={trackRef} role="region" aria-roledescription="carousel" aria-label="Brands we work with. Swipe or use arrow buttons to explore." tabIndex={0} onTouchStart={() => { pauseUntilRef.current = Date.now() + 5500 }} onWheel={() => { pauseUntilRef.current = Date.now() + 5500 }} onKeyDown={(event) => { if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') { event.preventDefault(); move(event.key === 'ArrowRight' ? 1 : -1) } }}>
        {brandLogos.map((brand, index) => (
          <div className={`brand-logo${index === position.index - 1 ? ' is-current' : ''}`} key={brand.alt} role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${brandLogos.length}: ${brand.alt}`}>
            <span className="brand-logo__number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            <div className="brand-logo__mark"><img src={brand.src} alt={brand.alt} loading="lazy" decoding="async" /></div>
            <span className="brand-logo__name">{brand.alt}</span>
          </div>
        ))}
      </div>
      <div className="brand-carousel__rail" aria-hidden="true"><span style={{ transform: `scaleX(${Math.max(.08, position.progress)})` }} /></div>
      <div className="brand-carousel__footer"><span>Swipe, scroll or use the arrows <ArrowRight size={14} aria-hidden="true" /></span></div>
    </div>
  )
}

export default function BrandStrip() {
  return (
    <section className={`relationships${siteConfig.showProductionPartners ? '' : ' relationships--standalone'}`} aria-label="Brands we work with">
      <div className="container">
        <BrandCarousel />
      </div>
      {siteConfig.showProductionPartners && (
        <div className="partner-panel">
          <div className="container">
            <PartnerCarousel />
          </div>
        </div>
      )}
    </section>
  )
}
