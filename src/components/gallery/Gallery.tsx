import { useCallback, useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { Media } from '../ui/Media'
import { prefersReducedMotion } from '../../hooks/useReveal'
import './gallery.css'

export function Gallery({ images, alts, name }: { images: string[]; alts: string[]; name: string }) {
  const [index, setIndex] = useState(0)
  const [lightbox, setLightbox] = useState(false)
  const mainRef = useRef<HTMLDivElement>(null)

  const go = useCallback((delta: number) => {
    setIndex((i) => (i + delta + images.length) % images.length)
  }, [images.length])

  useEffect(() => {
    if (!mainRef.current || prefersReducedMotion()) return
    gsap.fromTo(mainRef.current,
      { autoAlpha: 0.35, scale: 1.025 },
      { autoAlpha: 1, scale: 1, duration: 0.7, ease: 'expo.out' },
    )
  }, [index])

  useEffect(() => {
    if (!lightbox) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(false)
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    document.body.classList.add('is-locked')
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.classList.remove('is-locked')
    }
  }, [lightbox, go])

  return (
    <div className="gallery">
      <div className="gallery__stage">
        <div className="gallery__main" ref={mainRef}>
          <Media src={images[index]} alt={alts[index] ?? name} className="gallery__image" eager />
        </div>

        <button className="gallery__nav gallery__nav--prev" onClick={() => go(-1)} aria-label="Previous image">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M20 12H5M11 6l-6 6 6 6" /></svg>
        </button>
        <button className="gallery__nav gallery__nav--next" onClick={() => go(1)} aria-label="Next image">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M4 12h15M13 6l6 6-6 6" /></svg>
        </button>

        <span className="gallery__counter">
          {String(index + 1).padStart(2, '0')} <span>/</span> {String(images.length).padStart(2, '0')}
        </span>
        <button className="gallery__expand" onClick={() => setLightbox(true)} aria-label="Open full-screen gallery">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5" /></svg>
          Full screen
        </button>
      </div>

      <div className="gallery__thumbs" role="tablist" aria-label="Vehicle images">
        {images.map((src, i) => (
          <button
            key={src + i}
            className={`gallery__thumb${i === index ? ' is-active' : ''}`}
            onClick={() => setIndex(i)}
            role="tab"
            aria-selected={i === index}
            aria-label={alts[i] ?? `${name} image ${i + 1}`}
          >
            <Media src={src} alt="" className="gallery__thumb-img" />
          </button>
        ))}
      </div>

      {lightbox && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={`${name} image viewer`}>
          <button className="lightbox__close" onClick={() => setLightbox(false)} aria-label="Close gallery">✕</button>
          <button className="lightbox__nav lightbox__nav--prev" onClick={() => go(-1)} aria-label="Previous image">‹</button>
          <img src={images[index]} alt={alts[index] ?? name} className="lightbox__img" />
          <button className="lightbox__nav lightbox__nav--next" onClick={() => go(1)} aria-label="Next image">›</button>
          <span className="lightbox__counter">{index + 1} / {images.length}</span>
        </div>
      )}
    </div>
  )
}
