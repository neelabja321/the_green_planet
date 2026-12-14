import { useState } from 'react'
import { ArrowLeft, Check, Droplets, Gauge, Leaf, Sun } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import SEO from '../components/SEO'
import ImageWithFallback from '../components/ImageWithFallback'
import WhatsAppLink from '../components/WhatsAppLink'
import ProductCard from '../components/ProductCard'
import Lightbox from '../components/Lightbox'
import Reveal from '../components/Reveal'
import FinalCTA from '../components/FinalCTA'
import NotFound from './NotFound'
import { getPlantBySlug, plants } from '../data/plants'
import { getCategory } from '../data/categories'

export default function PlantDetail() {
  const { slug } = useParams()
  const plant = getPlantBySlug(slug)
  const [selected, setSelected] = useState(0)
  const [lightboxIndex, setLightboxIndex] = useState(null)
  if (!plant) return <NotFound />
  const category = getCategory(plant.category)
  const related = plants.filter((item) => item.category === plant.category && item.id !== plant.id).slice(0, 3)
  const facts = [
    { icon: Sun, label: 'Sunlight', value: plant.sunlight }, { icon: Droplets, label: 'Watering', value: plant.watering },
    { icon: Gauge, label: 'Maintenance', value: plant.maintenance }, { icon: Leaf, label: 'Plant type', value: plant.type },
  ]
  return (
    <>
      <SEO title={plant.name} description={`${plant.shortDescription} Enquire about availability and delivery from The Green Planet.`} image={plant.images[0]} />
      <section className="plant-detail section-pad">
        <div className="container">
          <Link to="/plants" className="back-link"><ArrowLeft size={17} /> Back to all plants</Link>
          <div className="plant-detail__grid">
            <Reveal className="plant-gallery">
              <button className="plant-gallery__main" onClick={() => setLightboxIndex(selected)} aria-label={`Open large image of ${plant.name}`}><ImageWithFallback src={plant.images[selected]} alt={`${plant.name}, view ${selected + 1}`} width="900" height="1080" loading="eager" fetchPriority="high" /></button>
              {plant.images.length > 1 && <div className="plant-thumbnails">{plant.images.map((image, index) => <button key={image} className={selected === index ? 'active' : ''} onClick={() => setSelected(index)} aria-label={`Show image ${index + 1} of ${plant.name}`}><ImageWithFallback src={image} alt="" width="180" height="180" /></button>)}</div>}
            </Reveal>
            <Reveal className="plant-detail__content" delay={0.1}>
              <div className="detail-topline"><p className="eyebrow">{category?.name}</p><span className={`availability availability--${plant.availability}`}>{plant.availability}</span></div>
              <h1>{plant.name}</h1><p className="detail-lead">{plant.shortDescription}</p><p>{plant.description}</p>
              <div className="plant-facts">{facts.map(({ icon: Icon, label, value }) => <div key={label}><Icon /><span>{label}</span><b>{value}</b></div>)}</div>
              <div className="tag-list">{plant.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              <div className="detail-enquiry"><div><Check size={18} /><p><b>Ask before you order</b><br />We’ll confirm availability, plant size, suitability, and delivery details.</p></div><WhatsAppLink type="product" value={plant.name} className="button button--primary button--full">Enquire about {plant.name}</WhatsAppLink></div>
            </Reveal>
          </div>
        </div>
      </section>
      <Lightbox items={plant.images} index={lightboxIndex} onClose={() => setLightboxIndex(null)} onChange={setLightboxIndex} />
      {related.length > 0 && <section className="related-plants section-pad"><div className="container"><p className="eyebrow">You may also like</p><h2>More from {category?.name}</h2><div className="product-grid">{related.map((item) => <ProductCard key={item.id} plant={item} />)}</div></div></section>}
      <FinalCTA />
    </>
  )
}