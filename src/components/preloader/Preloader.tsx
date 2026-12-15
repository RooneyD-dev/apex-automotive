import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { MEDIA } from '../../data/images'
import { useUIStore } from '../../store/useUIStore'
import { prefersReducedMotion } from '../../hooks/useReveal'
import './preloader.css'

/**
 * Bespoke opening sequence. Progress is driven by two measurable
 * critical resources (fonts + hero image) with a hard timeout so the
 * experience can never hang. No fabricated percentage is displayed.
 */
export function Preloader() {
  const setPhase = useUIStore((s) => s.setPreloaderPhase)
  const [progress, setProgress] = useState(0)
  const [resourcesReady, setResourcesReady] = useState(false)

  const root = useRef<HTMLDivElement>(null)
  const mark = useRef<SVGSVGElement>(null)
  const word = useRef<HTMLSpanElement>(null)
  const sub = useRef<HTMLSpanElement>(null)
  const copy = useRef<HTMLDivElement>(null)
  const line = useRef<HTMLSpanElement>(null)
  const curtain = useRef<HTMLDivElement>(null)
  /* Intro completion is React state, not a ref: whichever of the two
     conditions resolves last must re-trigger the exit gate. Refs cannot
     cause a re-render, so a ref-based gate silently never fires. */
  const [introDone, setIntroDone] = useState(false)
  const finished = useRef(false)

  /* ---- Genuine resource tracking ---------------------------- */
  useEffect(() => {
    let cancelled = false
    let fontsDone = false
    let imageDone = false
    let value = 0

    const bump = (next: number) => {
      if (cancelled) return
      value = Math.max(value, next)
      setProgress(value)
    }
    const check = () => {
      if (fontsDone && imageDone) {
        bump(100)
        setResourcesReady(true)
      }
    }

    const fontGuard = window.setTimeout(() => { fontsDone = true; bump(45); check() }, 2200)
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        window.clearTimeout(fontGuard)
        fontsDone = true
        bump(45)
        check()
      })
    } else {
      fontsDone = true
      bump(45)
    }

    const imageGuard = window.setTimeout(() => { imageDone = true; check() }, 2200)
    const hero = new Image()
    const finishImage = () => {
      window.clearTimeout(imageGuard)
      imageDone = true
      check()
    }
    hero.onload = finishImage
    hero.onerror = finishImage
    hero.src = MEDIA.hero.main
    if (hero.complete) finishImage()

    const hardStop = window.setTimeout(() => {
      bump(100)
      setResourcesReady(true)
    }, 4800)

    return () => {
      cancelled = true
      window.clearTimeout(fontGuard)
      window.clearTimeout(imageGuard)
      window.clearTimeout(hardStop)
    }
  }, [])

  /* ---- Entrance choreography -------------------------------- */
  useLayoutEffect(() => {
    if (!root.current) return
    const reduced = prefersReducedMotion()

    if (reduced) {
      gsap.set([word.current, sub.current, copy.current, line.current], { autoAlpha: 1, y: 0 })
      setIntroDone(true)
      return
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => setIntroDone(true),
      })

      tl.fromTo(mark.current,
        { rotation: -45, autoAlpha: 0, scale: 0.7 },
        { rotation: 0, autoAlpha: 1, scale: 1, duration: 1.1, ease: 'expo.out' },
      )
        .fromTo(word.current,
          { clipPath: 'inset(0 100% 0 0)', yPercent: 18 },
          { clipPath: 'inset(0 0% 0 0)', yPercent: 0, duration: 1.0, ease: 'expo.out' },
          '-=0.65',
        )
        .fromTo(sub.current,
          { autoAlpha: 0, letterSpacing: '0.5em' },
          { autoAlpha: 1, letterSpacing: '0.42em', duration: 0.8, ease: 'power2.out' },
          '-=0.5',
        )
        .fromTo(copy.current,
          { autoAlpha: 0, y: 16 },
          { autoAlpha: 1, y: 0, duration: 0.7, ease: 'power2.out' },
          '-=0.45',
        )
    }, root)

    /* Safety net for the intro. GSAP timelines are driven by its internal
       requestAnimationFrame ticker, which stalls in background tabs, throttled
       windows and some automation contexts. When that happens `onComplete`
       never fires, `introDone` stays false, and the whole site would sit under
       the curtain forever. A hard timeout guarantees the exit gate can open. */
    const introGuard = window.setTimeout(() => setIntroDone(true), 3500)

    return () => {
      window.clearTimeout(introGuard)
      ctx.revert()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  /* ---- Wait for intro + resources, then exit ----------------- */
  useEffect(() => {
    if (resourcesReady && introDone) finish()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resourcesReady, introDone])

  /* Progress line. GSAP's tween would be smoother, but it is driven by
     requestAnimationFrame and silently does not move when the ticker stalls.
     Setting the transform directly keeps the readout honest everywhere — the
     CSS transition on the fill supplies the smoothing. */
  useEffect(() => {
    if (!line.current) return
    line.current.style.transform = `scaleX(${progress / 100})`
  }, [progress])

  function finish() {
    if (finished.current || !root.current) return
    finished.current = true
    const reduced = prefersReducedMotion()

    const release = () => setPhase('done')

    if (reduced) {
      release()
      return
    }

    setPhase('revealing')

    /* Safety net: the visual exit is GSAP, but unmounting must never depend
       on a third-party timeline completing (a killed context, a background-tab
       throttled RAF, or a reverted cleanup would otherwise trap the curtain
       over the site permanently). */
    const safety = window.setTimeout(release, 2000)

    const tl = gsap.timeline({
      onComplete: () => {
        window.clearTimeout(safety)
        release()
      },
    })
    tl.to([mark.current, word.current, sub.current, copy.current], {
      autoAlpha: 0, y: -14, duration: 0.45, stagger: 0.04, ease: 'power2.in',
    })
      .to('.preloader__progress', { autoAlpha: 0, duration: 0.3 }, '-=0.4')
      .to(curtain.current, {
        yPercent: -100, duration: 1.15, ease: 'expo.inOut',
      }, '-=0.1')
  }

  return (
    <div className="preloader" ref={root} role="status" aria-live="polite" aria-label="Loading APEX Automotive">
      <div className="preloader__curtain" ref={curtain} />
      <div className="preloader__content">
        <div className="preloader__brand">
          <svg className="preloader__mark" ref={mark} viewBox="0 0 48 48" fill="none" aria-hidden="true">
            <path d="M24 2 46 24 24 46 2 24 24 2Z" stroke="currentColor" strokeWidth="1" />
            <path d="M24 10 38 24 24 38 10 24 24 10Z" stroke="currentColor" strokeWidth="0.5" opacity="0.45" />
            <path d="M24 2v44M2 24h44" stroke="currentColor" strokeWidth="0.4" opacity="0.25" />
          </svg>
          <div className="preloader__wordwrap">
            <span className="preloader__word" ref={word}>APEX</span>
            <span className="preloader__sub" ref={sub}>AUTOMOTIVE</span>
          </div>
        </div>

        <div className="preloader__copy" ref={copy}>
          <span className="preloader__line1">EXCEPTIONAL AUTOMOBILES.</span>
          <span className="preloader__line2 serif">Extraordinary experiences.</span>
        </div>
      </div>

      <div className="preloader__progress" aria-hidden="true">
        <span className="preloader__progress-label">ESTABLISHING THE SHOWROOM</span>
        <span className="preloader__track"><span className="preloader__fill" ref={line} /></span>
      </div>
    </div>
  )
}
