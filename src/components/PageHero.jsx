import Reveal from './Reveal'
import ImageWithFallback from './ImageWithFallback'

export default function PageHero({ eyebrow, title, copy, image, children }) {
  return (
    <section className="page-hero">
      <ImageWithFallback src={image} alt="" className="page-hero__image" width="1600" height="800" loading="eager" fetchPriority="high" />
      <div className="page-hero__shade" />
      <Reveal className="container page-hero__content">
        <p className="eyebrow eyebrow--light">{eyebrow}</p>
        <h1>{title}</h1>
        {copy && <p>{copy}</p>}
        {children}
      </Reveal>
    </section>
  )
}