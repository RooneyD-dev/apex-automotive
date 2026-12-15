import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import type { PointerEvent as ReactPointerEvent, KeyboardEvent as ReactKeyboardEvent } from 'react'
import { Media } from '../components/ui/Media'
import { prefersReducedMotion } from '../hooks/useReveal'
import { useUIStore } from '../store/useUIStore'
import './vehicle-studio.css'

const GLBViewer = lazy(() => import('./GLBViewer'))

interface VehicleStudioProps {
  images: string[]
  alts: string[]
  name: string
  /** Supply a licensed .glb URL to enable the real interactive 3D viewer. */
  modelUrl?: string | null
}

type View = { label: string; index: number }

const ZOOM_MIN = 1
const ZOOM_MAX = 3

export function VehicleStudio({ images, alts, name, modelUrl = null }: VehicleStudioProps) {
  const [view, setView] = useState(0)
  const [zoom, setZoom] = useState(1)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [dragging, setDragging] = useState(false)
  const drag = useRef({ x: 0, y: 0, ox: 0, oy: 0 })
  const fullscreen = useUIStore((s) => s.studioFullscreen)
  const setFullscreen = useUIStore((s) => s.setStudioFullscreen)

  const views: View[] = modelUrl
    ? [{ label: 'Interior', index: 2 }]
    : [
        { label: 'Front', index: 0 },
        { label: 'Rear', index: 1 },
        { label: 'Interior', index: 2 },
        { label: 'Detail', index: 3 },
      ].filter((v) => v.index < images.length)

  const reset = useCallback(() => {
    setZoom(1)
    setOffset({ x: 0, y: 0 })
  }, [])

  useEffect(() => {
    if (!fullscreen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFullscreen(false)
      if (e.key === '+' || e.key === '=') setZoom((z) => Math.min(ZOOM_MAX, z + 0.25))
      if (e.key === '-') setZoom((z) => Math.max(ZOOM_MIN, z - 0.25))
      if (e.key === '0') reset()
    }
    window.addEventListener('keydown', onKey)
    document.body.classList.add('is-locked')
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.classList.remove('is-locked')
    }
  }, [fullscreen, reset, setFullscreen])

  useEffect(() => {
    if (!fullscreen) return
    setView(0)
    reset()
  }, [fullscreen, reset])

  const changeView = (index: number) => {
    setView(index)
    reset()
  }

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (modelUrl || zoom === 1) return
    drag.current = { x: e.clientX, y: e.clientY, ox: offset.x, oy: offset.y }
    setDragging(true)
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragging || modelUrl) return
    setOffset({
      x: drag.current.ox + (e.clientX - drag.current.x),
      y: drag.current.oy + (e.clientY - drag.current.y),
    })
  }

  const endDrag = () => setDragging(false)

  const onStageKey = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') changeView((view + 1) % views.length)
    if (e.key === 'ArrowLeft') changeView((view - 1 + views.length) % views.length)
  }

  const stageClass = `studio__stage${dragging ? ' is-dragging' : ''}${modelUrl ? ' is-3d' : ''}`
  const imageTransform = `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${zoom})`

  const stage = (
    <div
      className={stageClass}
      role="group"
      aria-label={`${name} studio viewer`}
      tabIndex={0}
      onKeyDown={onStageKey}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
    >
      <div className="studio__viewfinder" aria-hidden="true">
        <span /><span /><span /><span />
      </div>

      {modelUrl ? (
        <Suspense fallback={<div className="studio__loading">Preparing 3D model…</div>}>
          <GLBViewer modelUrl={modelUrl} />
        </Suspense>
      ) : (
        <div className="studio__image-wrap" style={{ transform: imageTransform }}>
          <Media
            src={images[view] ?? images[0]}
            alt={alts[view] ?? `${name}, studio view`}
            className="studio__image"
            eager
          />
        </div>
      )}

      <span className="studio__counter">
        {String(view + 1).padStart(2, '0')} / {String(views.length).padStart(2, '0')}
      </span>

      {!modelUrl && (
        <div className="studio__zoom">
          <button type="button" onClick={() => setZoom((z) => Math.min(ZOOM_MAX, z + 0.25))} aria-label="Zoom in">+</button>
          <span aria-hidden="true">{Math.round(zoom * 100)}%</span>
          <button type="button" onClick={() => setZoom((z) => Math.max(ZOOM_MIN, z - 0.25))} aria-label="Zoom out">−</button>
          <button type="button" onClick={reset} aria-label="Reset view">Reset</button>
        </div>
      )}

      <button
        type="button"
        className="studio__fullscreen"
        onClick={() => setFullscreen(!fullscreen)}
        aria-label={fullscreen ? 'Exit full-screen studio' : 'Open full-screen studio'}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
          <path d="M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5" />
        </svg>
        {fullscreen ? 'Exit full screen' : 'Full screen'}
      </button>
    </div>
  )

  const controls = (
    <div className="studio__controls">
      <div className="studio__views" role="tablist" aria-label="Studio views">
        {views.map((v, i) => (
          <button
            key={v.label}
            type="button"
            role="tab"
            aria-selected={i === view}
            className={`studio__view-tab${i === view ? ' is-active' : ''}`}
            onClick={() => changeView(i)}
          >
            <span className="studio__view-n">0{i + 1}</span>
            {v.label}
          </button>
        ))}
      </div>
      <p className="studio__hint">
        {modelUrl
          ? 'Drag to rotate · scroll to zoom'
          : 'Drag to pan · use + / − to zoom · arrow keys change view'}
      </p>
    </div>
  )

  if (fullscreen) {
    return (
      <div className="studio studio--fullscreen" role="dialog" aria-modal="true" aria-label={`${name} studio`}>
        <div className="studio__fullscreen-inner">
          {stage}
          {controls}
        </div>
      </div>
    )
  }

  return (
    <div className={`studio${prefersReducedMotion() ? ' studio--still' : ''}`}>
      {stage}
      {controls}
      {!modelUrl && (
        <p className="studio__note">
          Interactive 3D presentation is pending a licensed vehicle model. This is a high-resolution photographic viewer with working pan, zoom and view selection.
        </p>
      )}
    </div>
  )
}
