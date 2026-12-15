import { useState } from 'react'

interface MediaProps {
  src: string
  alt: string
  className?: string
  sizes?: string
  eager?: boolean
}

/**
 * Image with a graceful dark fallback. Native lazy loading by default so
 * below-the-fold photography never blocks the initial render.
 */
export function Media({ src, alt, className, sizes, eager = false }: MediaProps) {
  const [failed, setFailed] = useState(false)
  const [loaded, setLoaded] = useState(false)

  return (
    <span className={`media${className ? ` ${className}` : ''}${loaded ? ' is-loaded' : ''}`}>
      {failed ? (
        <span className="media__fallback" role="img" aria-label={alt}>
          <span className="media__fallback-mark" aria-hidden="true">APEX</span>
        </span>
      ) : (
        <img
          src={src}
          alt={alt}
          className="media__img"
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          sizes={sizes}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
        />
      )}
    </span>
  )
}
