import { useState } from 'react'
import { Leaf } from 'lucide-react'

export default function ImageWithFallback({ src, alt, className = '', width, height, loading = 'lazy', fetchPriority, sizes, onClick }) {
  const [failed, setFailed] = useState(false)
  if (failed || !src) {
    return (
      <div className={`image-fallback ${className}`} role="img" aria-label={alt || 'Botanical image unavailable'} onClick={onClick}>
        <Leaf aria-hidden="true" />
        <span>Image coming soon</span>
      </div>
    )
  }
  const responsiveBase = src.endsWith('.webp') ? src.slice(0, -5) : null
  const srcSet = responsiveBase ? `${responsiveBase}-sm.webp 480w, ${responsiveBase}-md.webp 850w, ${src} 1400w` : undefined
  return (
    <img
      src={src}
      srcSet={srcSet}
      alt={alt}
      className={className}
      width={width}
      height={height}
      loading={loading}
      fetchPriority={fetchPriority}
      sizes={sizes || '(max-width: 640px) 100vw, 900px'}
      onError={() => setFailed(true)}
      onClick={onClick}
    />
  )
}
