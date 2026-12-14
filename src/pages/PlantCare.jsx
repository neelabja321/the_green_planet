import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import PageHero from '../components/PageHero'
import ImageWithFallback from '../components/ImageWithFallback'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import FinalCTA from '../components/FinalCTA'
import { posts } from '../data/blog'

export default function PlantCare() {
  const [lead, ...rest] = posts
  return (
    <>
      <SEO title="Plant Care & Gardening Guides" description="Practical gardening guides for Indian homes, from indoor plant care to terrace gardens and growing food at home." />
      <PageHero eyebrow="The knowledge centre" title={<>Learn to Read<br /><em>the Language of Plants</em></>} copy="Clear, practical guidance for choosing well, caring better, and growing with confidence." image="/images/hero/care-hero.webp" />
      <section className="knowledge-page section-pad"><div className="container">
        <Reveal><SectionHeading eyebrow="Featured guide" title="Useful Knowledge, Beautifully Simple" copy="Gardening becomes easier when you understand the few conditions that matter most." /></Reveal>
        <Reveal className="featured-article"><Link to={`/plant-care/${lead.slug}`}><ImageWithFallback src={lead.image} alt={lead.title} width="1100" height="750" /></Link><div><div className="article-card__meta"><span>{lead.category}</span><span>{lead.readTime}</span></div><h2>{lead.title}</h2><p>{lead.excerpt}</p><Link to={`/plant-care/${lead.slug}`} className="button button--primary">Read the guide <ArrowRight size={17} /></Link></div></Reveal>
        <div className="knowledge-grid">{rest.map((post, index) => <Reveal className="knowledge-card" key={post.id} delay={(index % 3) * 0.06}><Link to={`/plant-care/${post.slug}`}><ImageWithFallback src={post.image} alt={post.title} width="700" height="500" /></Link><div className="article-card__meta"><span>{post.category}</span><span>{post.readTime}</span></div><h3><Link to={`/plant-care/${post.slug}`}>{post.title}</Link></h3><p>{post.excerpt}</p><Link to={`/plant-care/${post.slug}`} className="text-link">Read article <ArrowRight size={16} /></Link></Reveal>)}</div>
      </div></section><FinalCTA />
    </>
  )
}