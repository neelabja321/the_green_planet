import { useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useLockBody } from '../hooks/useLockBody'
import ImageWithFallback from './ImageWithFallback'

export default function Lightbox({ items, index, onClose, onChange }) {
  const open = index !== null
  const dialogRef = useRef(null)
  const closeRef = useRef(null)
  const previousFocusRef = useRef(null)
  useLockBody(open)

  useEffect(() => {
    if (!open) return undefined
    previousFocusRef.current = document.activeElement
    const focusFrame = requestAnimationFrame(() => closeRef.current?.focus())
    return () => {
      cancelAnimationFrame(focusFrame)
      previousFocusRef.current?.focus()
    }
  }, [open])

  useEffect(() => {
    if (!open) return undefined
    const handleKey = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowRight') onChange((index + 1) % items.length)
      if (event.key === 'ArrowLeft') onChange((index - 1 + items.length) % items.length)
      if (event.key === 'Tab') {
        const controls = [...dialogRef.current.querySelectorAll('button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])')]
        const first = controls[0]
        const last = controls[controls.length - 1]
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus() }
        if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus() }
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [open, index, items.length, onClose, onChange])

  if (!open) return null
  const item = items[index]
  const src = typeof item === 'string' ? item : item.image
  const title = typeof item === 'string' ? 'Plant photograph' : item.title
  return (
    <div ref={dialogRef} className="lightbox" role="dialog" aria-modal="true" aria-label="Image viewer" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <button ref={closeRef} className="lightbox__close" onClick={onClose} aria-label="Close image viewer"><X /></button>
      {items.length > 1 && <button className="lightbox__nav lightbox__nav--prev" onClick={() => onChange((index - 1 + items.length) % items.length)} aria-label="Previous image"><ChevronLeft /></button>}
      <figure><ImageWithFallback src={src} alt={title} width="1400" height="1000" /><figcaption>{title}</figcaption></figure>
      {items.length > 1 && <button className="lightbox__nav lightbox__nav--next" onClick={() => onChange((index + 1) % items.length)} aria-label="Next image"><ChevronRight /></button>}
    </div>
  )
}
