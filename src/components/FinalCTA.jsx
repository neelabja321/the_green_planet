import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import WhatsAppLink from './WhatsAppLink'
import Reveal from './Reveal'

export default function FinalCTA() {
  return (
    <section className="final-cta section-pad">
      <div className="container">
        <Reveal className="final-cta__panel">
          <div><p className="eyebrow eyebrow--light">A garden begins with a conversation</p><h2>Let’s Make Your World<br />a Little Greener.</h2><p>Whether you’re looking for a single plant or planning an entire garden, we’re here to help.</p></div>
          <div className="button-row"><WhatsAppLink className="button button--ivory">WhatsApp Us</WhatsAppLink><Link to="/plants" className="button button--ghost-light">Explore Plants <ArrowRight size={18} /></Link></div>
        </Reveal>
      </div>
    </section>
  )
}