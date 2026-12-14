import { useEffect } from 'react'

const SITE_NAME = 'The Green Planet'
const DEFAULT_DESCRIPTION = 'Premium plants, personalised gardening guidance, and complete garden setup assistance across India.'

function setMeta(selector, attributes) {
  let element = document.head.querySelector(selector)
  if (!element) {
    element = document.createElement('meta')
    Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, value))
    document.head.appendChild(element)
  }
  return element
}

export default function SEO({ title, description = DEFAULT_DESCRIPTION, image = '/images/og-cover.webp' }) {
  useEffect(() => {
    const fullTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} | Grow Green. Live Better.`
    document.title = fullTitle
    setMeta('meta[name="description"]', { name: 'description' }).setAttribute('content', description)
    setMeta('meta[property="og:title"]', { property: 'og:title' }).setAttribute('content', fullTitle)
    setMeta('meta[property="og:description"]', { property: 'og:description' }).setAttribute('content', description)
    setMeta('meta[property="og:image"]', { property: 'og:image' }).setAttribute('content', image)
    setMeta('meta[name="twitter:title"]', { name: 'twitter:title' }).setAttribute('content', fullTitle)
    setMeta('meta[name="twitter:description"]', { name: 'twitter:description' }).setAttribute('content', description)
  }, [title, description, image])
  return null
}
