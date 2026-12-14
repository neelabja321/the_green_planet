import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import SEO from '../components/SEO'
import ImageWithFallback from '../components/ImageWithFallback'
import Reveal from '../components/Reveal'
import WhatsAppLink from '../components/WhatsAppLink'
import NotFound from './NotFound'
import { getPostBySlug, posts } from '../data/blog'

export default function BlogDetail() {
  const { slug } = useParams()
  const post = getPostBySlug(slug)
  if (!post) return <NotFound />
  const more = posts.filter((item) => item.id !== post.id).slice(0, 2)
  return (
    <>
      <SEO title={post.title} description={post.excerpt} image={post.image} />
      <article className="article-detail">
        <header className="article-header section-pad"><div className="container narrow"><Link to="/plant-care" className="back-link"><ArrowLeft size={17} /> Back to knowledge centre</Link><Reveal><div className="article-card__meta"><span>{post.category}</span><span>{post.readTime}</span></div><h1>{post.title}</h1><p>{post.excerpt}</p></Reveal></div></header>
        <div className="container article-hero-image"><ImageWithFallback src={post.images[0]} alt={post.title} width="1600" height="920" loading="eager" fetchPriority="high" /></div>
        <div className="container article-body"><div className="article-body__main">{post.content.map((section, index) => <Reveal key={section.heading}><section><span>0{index + 1}</span><h2>{section.heading}</h2><p>{section.text}</p>{post.images[index + 1] && <ImageWithFallback src={post.images[index + 1]} alt={`${post.title}: ${section.heading}`} width="900" height="620" />}</section></Reveal>)}</div><aside><p className="eyebrow">Need a little help?</p><h3>Ask about your plants</h3><p>Share your space and gardening questions with our team.</p><WhatsAppLink className="button button--primary button--full">Talk to our team</WhatsAppLink></aside></div>
      </article>
      <section className="more-articles section-pad"><div className="container"><p className="eyebrow">Continue learning</p><h2>More from the journal</h2><div className="knowledge-grid knowledge-grid--two">{more.map((item) => <article className="knowledge-card" key={item.id}><Link to={`/plant-care/${item.slug}`}><ImageWithFallback src={item.image} alt={item.title} width="700" height="500" /></Link><h3>{item.title}</h3><Link className="text-link" to={`/plant-care/${item.slug}`}>Read article <ArrowRight size={16} /></Link></article>)}</div></div></section>
    </>
  )
}