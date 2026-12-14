import { ArrowUpRight, Camera, Share2, Play } from 'lucide-react'
import { Link } from 'react-router-dom'
import Logo from './Logo'
import { BUSINESS } from '../config/business'
import { categories } from '../data/categories'
import { services } from '../data/services'
import WhatsAppLink from './WhatsAppLink'

const socialItems = [
  { key: 'instagram', label: 'Instagram', icon: Camera },
  { key: 'facebook', label: 'Facebook', icon: Share2 },
  { key: 'youtube', label: 'YouTube', icon: Play },
]

export default function Footer() {
  const activeSocials = socialItems.filter((item) => BUSINESS[item.key])
  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <div className="footer-brand">
          <Logo light />
          <p>Your complete plant and gardening destination. Thoughtful greens, practical guidance, and garden support for homes across India.</p>
          <WhatsAppLink className="footer-enquire">Begin an enquiry <ArrowUpRight size={17} /></WhatsAppLink>
          {activeSocials.length > 0 && <div className="social-links">{activeSocials.map(({ key, label, icon: Icon }) => <a key={key} href={BUSINESS[key]} target="_blank" rel="noopener noreferrer" aria-label={`${label} (opens in a new tab)`}><Icon /></a>)}</div>}
        </div>
        <div className="footer-links"><h3>Navigate</h3><Link to="/plants">Explore Plants</Link><Link to="/services">Our Services</Link><Link to="/plant-care">Plant Care</Link><Link to="/about">About Us</Link><Link to="/contact">Contact</Link></div>
        <div className="footer-links"><h3>Collections</h3>{categories.slice(0, 6).map((category) => <Link key={category.id} to={`/plants?category=${category.id}`}>{category.name}</Link>)}</div>
        <div className="footer-links"><h3>Garden services</h3>{services.slice(0, 5).map((service) => <Link key={service.id} to={`/services#${service.id}`}>{service.name}</Link>)}</div>
      </div>
      <div className="container footer-note">
        <p>Plant delivery is available across India, subject to courier acceptance, destination, and plant suitability.</p>
        <p>Contact details can be updated in <code>src/config/business.js</code>.</p>
      </div>
      <div className="container footer-bottom"><p>© {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.</p><div><Link to="/privacy">Privacy Policy</Link><Link to="/delivery">Delivery Information</Link></div></div>
    </footer>
  )
}