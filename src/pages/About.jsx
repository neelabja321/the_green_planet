import { ArrowRight, Heart, Leaf, Lightbulb, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import PageHero from '../components/PageHero'
import ImageWithFallback from '../components/ImageWithFallback'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import FinalCTA from '../components/FinalCTA'

const principles = [
  { icon: Leaf, title: 'Plants with purpose', copy: 'We look beyond appearance to consider light, space, routine, and long-term care.' },
  { icon: Lightbulb, title: 'Guidance over guesswork', copy: 'Clear information helps people make better plant choices and enjoy gardening more.' },
  { icon: Users, title: 'Personal before transactional', copy: 'A useful recommendation begins by understanding the person and place behind the enquiry.' },
  { icon: Heart, title: 'Joy in everyday growing', copy: 'Gardening should feel restorative, rewarding, and possible for ordinary homes.' },
]

export default function About() {
  return (
    <>
      <SEO title="About Us" description="Discover The Green Planet's approach to thoughtful plant selection, practical gardening guidance, and greener Indian homes." />
      <PageHero eyebrow="Our point of view" title={<>Every Home Deserves<br /><em>a Living Corner</em></>} copy="The Green Planet exists to make beautiful, lasting gardens feel possible, even if you are beginning with a single windowsill." image="/images/hero/about-hero.webp" />
      <section className="about-story section-pad"><div className="container intro-grid"><Reveal className="about-image"><ImageWithFallback src="/images/hero/about-story.webp" alt="A succulent growing in a small ceramic pot" width="900" height="1050" /><span>Nature, made personal.</span></Reveal><Reveal className="intro-copy" delay={0.1}><p className="eyebrow">The Green Planet</p><h2>A Nursery Experience Built Around <em>How You Live</em></h2><p className="lead">We are creating a complete plant and gardening destination for people who want more green in their lives and better guidance along the way.</p><p>Our approach connects plant selection with the realities of Indian homes: changing seasons, intense light, compact balconies, open terraces, busy routines, and first-time questions.</p><p>That is why our work extends beyond plant collections. We help people understand what will grow well, how to care for it, and how to shape an entire garden with confidence.</p><Link to="/services" className="text-link">Explore our services <ArrowRight size={17} /></Link></Reveal></div></section>
      <section className="principles section-pad"><div className="container"><Reveal><SectionHeading eyebrow="What guides us" title="A More Thoughtful Way to Grow" align="center" /></Reveal><div className="principle-grid">{principles.map(({ icon: Icon, title, copy }, index) => <Reveal className="principle-card" key={title} delay={index * 0.06}><Icon /><h3>{title}</h3><p>{copy}</p></Reveal>)}</div></div></section>
      <section className="about-manifesto"><ImageWithFallback src="/images/hero/manifesto.webp" alt="Layered tropical foliage" width="1800" height="950" /><div className="container"><Reveal><p className="eyebrow eyebrow--light">Our belief</p><blockquote>“A garden does not have to be large to change the way a home feels.”</blockquote><p>Start where you are. Grow what suits you. Learn as the garden changes.</p></Reveal></div></section>
      <FinalCTA />
    </>
  )
}