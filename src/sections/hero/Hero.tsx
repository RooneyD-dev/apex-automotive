import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Link } from 'react-router-dom'
import { MEDIA } from '../../data/images'
import { prefersReducedMotion } from '../../hooks/useReveal'
import './hero.css'

gsap.registerPlugin(ScrollTrigger)

export function Hero() {
  const root = useRef<HTMLElement>(null)
  const image = useRef<HTMLDivElement>(null)
  const lines = useRef<HTMLSpanElement[]>([])

  useLayoutEffect(() => {
    if (!root.current || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.1 })
      tl.fromTo(image.current,
        { clipPath: 'inset(12% 0 0 0)', scale: 1.08 },
        { clipPath: 'inset(0% 0 0 0)', scale: 1, duration: 1.6, ease: 'expo.out' },
      )
        .fromTo('.hero__eyebrow', { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power2.out' }, '-=1.0')
        .fromTo(lines.current, { yPercent: 110 }, { yPercent: 0, duration: 1.1, stagger: 0.09, ease: 'expo.out' }, '-=0.7')
        .fromTo('.hero__intro, .hero__actions', { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.12, ease: 'power2.out' }, '-=0.7')
        .fromTo('.hero__foot', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8 }, '-=0.5')

      gsap.to(image.current, {
        yPercent: 12,
        scale: 1.06,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  const setLine = (el: HTMLSpanElement | null) => {
    if (el && !lines.current.includes(el)) lines.current.push(el)
  }

  return (
    <section className="hero" ref={root} aria-label="Featured vehicle introduction">
      <div className="hero__image" ref={image}>
        {/*
          React 18.3 renders the lowercase `fetchpriority` attribute through to the
          DOM (the camel-case prop is React 19 only and warns in 18). Cast is
          required because @types/react 18 does not declare the lowercase form.
        */}
        <img
          src={MEDIA.hero.main}
          alt="Dark cinematic view of a premium supercar"
          decoding="async"
          {...({ fetchpriority: 'high' } as Record<string, string>)}
        />
      </div>
      <div className="hero__veil" aria-hidden="true" />

      <div className="hero__content container">
        <p className="hero__eyebrow eyebrow">APEX AUTOMOTIVE — A CURATED COLLECTION</p>

        <h1 className="hero__title display">
          <span className="hero__line"><span ref={setLine}>The art of</span></span>
          <span className="hero__line hero__line--accent"><span ref={setLine}><em className="serif">exceptional</em></span></span>
          <span className="hero__line"><span ref={setLine}>driving.</span></span>
        </h1>

        <p className="hero__intro">
          Discover a collection of extraordinary automobiles — selected for the way they make you feel,
          not just the way they perform.
        </p>

        <div className="hero__actions">
          <Link to="/inventory" className="hero__primary">
            Explore the collection <span aria-hidden="true">↗</span>
          </Link>
          <Link to="/contact" className="hero__secondary">Arrange a private viewing</Link>
        </div>
      </div>

      <div className="hero__foot container">
        <div className="hero__caption">
          <span className="hero__caption-index">01</span>
          <span className="hero__caption-text">
            <strong>Featured</strong> Lamborghini Urus Performante — demonstration vehicle
          </span>
        </div>
        <div className="hero__scroll" aria-hidden="true">
          <span>Scroll to discover</span>
          <span className="hero__scroll-line" />
        </div>
      </div>
    </section>
  )
}
