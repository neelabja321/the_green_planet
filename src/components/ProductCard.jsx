import { ArrowUpRight, Droplets, Sun } from 'lucide-react'
import { Link } from 'react-router-dom'
import ImageWithFallback from './ImageWithFallback'
import WhatsAppLink from './WhatsAppLink'
import { getCategory } from '../data/categories'

export default function ProductCard({ plant }) {
  const category = getCategory(plant.category)
  return (
    <article className="product-card">
      <Link to={`/plants/${plant.slug}`} className="product-card__image" aria-label={`View ${plant.name} details`}>
        <ImageWithFallback src={plant.images[0]} alt={plant.name} width="560" height="700" sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw" />
        <span className={`availability availability--${plant.availability}`}>{plant.availability}</span>
        {plant.images.length > 1 && <div className="product-card__thumbs">{plant.images.slice(1, 3).map((image, index) => <ImageWithFallback key={image} src={image} alt={`${plant.name}, alternate view ${index + 2}`} width="52" height="52" sizes="52px" />)}</div>}
        <span className="view-detail"><ArrowUpRight size={17} /> View details</span>
      </Link>
      <div className="product-card__body">
        <p className="card-kicker">{category?.name || plant.category}</p>
        <h3><Link to={`/plants/${plant.slug}`}>{plant.name}</Link></h3>
        <p>{plant.shortDescription}</p>
        <div className="plant-meta">
          <span><Sun size={15} />{plant.sunlight}</span>
          <span><Droplets size={15} />{plant.watering}</span>
        </div>
        <WhatsAppLink type="product" value={plant.name} className="button button--line button--full">Enquire on WhatsApp</WhatsAppLink>
      </div>
    </article>
  )
}