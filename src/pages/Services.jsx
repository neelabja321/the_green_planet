import { Check, MessageCircle } from 'lucide-react'
import SEO from '../components/SEO'
import PageHero from '../components/PageHero'
import ImageWithFallback from '../components/ImageWithFallback'
import WhatsAppLink from '../components/WhatsAppLink'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import FinalCTA from '../components/FinalCTA'
import { services } from '../data/services'

export default function Services() {
  return (
    <>
      <SEO title="Gardening Services" description="Explore home, balcony, and terrace garden setup, personalised consultation, beginner guidance, and plant care assistance." />
      <PageHero eyebrow="Gardens, thoughtfully made" title={<>A Greener Space,<br /><em>Designed Around You</em></>} copy="From a first plant to a complete garden, our support begins with your conditions, your routine, and your vision." image="/images/hero/services-hero.webp"><WhatsAppLink type="general" className="button button--ivory">Discuss your garden</WhatsAppLink></PageHero>
      <section className="services-intro section-pad"><div className="container narrow"><Reveal><SectionHeading eyebrow="How we can help" title="Practical Expertise. Personal Attention." copy="No two homes receive light in quite the same way. No two gardeners have the same routine. We shape every recommendation around the realities of your space." align="center" /></Reveal></div></section>
      <section className="services-page"><div className="container">{services.map((service, index) => <article id={service.id} className={`service-feature ${index % 2 ? 'service-feature--reverse' : ''}`} key={service.id}>
        <Reveal className="service-feature__media"><ImageWithFallback src={service.images[0]} alt={service.name} width="900" height="820" /><ImageWithFallback src={service.images[1]} alt={`${service.name} detail`} width="420" height="420" /></Reveal>
        <Reveal className="service-feature__content" delay={0.08}><span className="service-number">0{index + 1}</span><p className="eyebrow">{service.eyebrow}</p><h2>{service.name}</h2><p>{service.description}</p><ul>{service.includes.map((item) => <li key={item}><Check size={17} />{item}</li>)}</ul><WhatsAppLink type="service" value={service.name} className="button button--primary"><MessageCircle size={18} /> Enquire about this service</WhatsAppLink></Reveal>
      </article>)}</div></section>
      <section className="process-section section-pad"><div className="container"><Reveal><SectionHeading eyebrow="A clear, human process" title="From Conversation to Cultivation" align="center" light /></Reveal><div className="process-grid">{[['01','Tell us about your space','Share photographs, location, light, and what you hope to grow.'],['02','Receive considered guidance','We help clarify suitable plants, garden direction, and practical next steps.'],['03','Bring the garden to life','Move ahead with the plants or setup support that fits your needs.']].map(([number,title,copy]) => <Reveal className="process-card" key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p></Reveal>)}</div></div></section>
      <FinalCTA />
    </>
  )
}