import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowRight, BookOpen, Headphones, Home as HomeIcon, MapPin, PackageCheck, Sparkles, Sprout } from 'lucide-react'
import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import Reveal from '../components/Reveal'
import ImageWithFallback from '../components/ImageWithFallback'
import WhatsAppLink from '../components/WhatsAppLink'
import SectionHeading from '../components/SectionHeading'
import ProductCard from '../components/ProductCard'
import Lightbox from '../components/Lightbox'
import FinalCTA from '../components/FinalCTA'
import { categories } from '../data/categories'
import { featuredPlants } from '../data/plants'
import { services } from '../data/services'
import { posts } from '../data/blog'
import { galleryItems } from '../data/gallery'
import { testimonials } from '../data/testimonials'

const advantages = [
  { icon: Sprout, title: 'Wide Variety of Plants', copy: 'From dependable everyday greens to seasonal and uncommon botanical finds.' },
  { icon: BookOpen, title: 'Guidance for Everyone', copy: 'Clear plant care support, whether you are beginning or growing your collection.' },
  { icon: Sparkles, title: 'Personalised Recommendations', copy: 'Plant suggestions shaped around your light, space, lifestyle, and goals.' },
  { icon: HomeIcon, title: 'Garden Setup Assistance', copy: 'Practical support for home, balcony, and terrace garden projects.' },
  { icon: PackageCheck, title: 'Delivery Across India', copy: 'Subject to courier acceptance, destination, and plant shipping suitability.' },
  { icon: Headphones, title: 'Dedicated Customer Support', copy: 'A direct conversation for availability, selection, and gardening questions.' },
]

export default function Home() {
  const reduceMotion = useReducedMotion()
  const [lightboxIndex, setLightboxIndex] = useState(null)
  return (
    <>
      <SEO />
      <section className="home-hero">
        <ImageWithFallback src="/images/hero/hero-main.webp" alt="Lush green plants in a serene sunlit interior" className="home-hero__image" width="1920" height="1200" loading="eager" fetchPriority="high" sizes="100vw" />
        <div className="home-hero__veil" />
        <motion.div className="hero-orbit hero-orbit--one" animate={reduceMotion ? {} : { y: [0, -12, 0], rotate: [-2, 2, -2] }} transition={{ repeat: Infinity, duration: 8, ease: 'easeInOut' }} />
        <motion.div className="hero-orbit hero-orbit--two" animate={reduceMotion ? {} : { y: [0, 16, 0] }} transition={{ repeat: Infinity, duration: 10, ease: 'easeInOut' }} />
        <div className="container home-hero__content">
          <motion.div initial={reduceMotion ? false : { opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
            <p className="hero-kicker"><span /> Grow Green. Live Better.</p>
            <h1>Bring Nature Home.<br /><em>Grow Your Own Paradise.</em></h1>
            <p className="hero-copy">Discover beautiful plants, transform your living spaces, and experience the joy of gardening with The Green Planet.</p>
            <div className="button-row"><Link to="/plants" className="button button--ivory">Explore Plants <ArrowRight size={18} /></Link><WhatsAppLink className="button button--glass">Talk to Our Team</WhatsAppLink></div>
          </motion.div>
          <motion.aside className="hero-glass-card" initial={reduceMotion ? false : { opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.9, delay: 0.25 }}>
            <span className="hero-glass-card__number">01</span>
            <p>Plants selected with purpose</p>
            <div><span>For your light</span><span>For your space</span><span>For your life</span></div>
          </motion.aside>
        </div>
        <a className="hero-scroll" href="#introduction"><ArrowDown size={16} /> Discover our world</a>
      </section>

      <section id="introduction" className="intro section-pad">
        <div className="container intro-grid">
          <Reveal className="intro-collage">
            <ImageWithFallback src="/images/hero/intro-main.webp" alt="A gardener tending a collection of healthy plants" className="intro-collage__main" width="760" height="900" />
            <ImageWithFallback src="/images/hero/intro-detail.webp" alt="Detailed green leaves" className="intro-collage__detail" width="420" height="520" />
            <span className="intro-seal"><b>GROW</b><i>with intention</i></span>
          </Reveal>
          <Reveal className="intro-copy" delay={0.12}>
            <p className="eyebrow">Your complete gardening destination</p>
            <h2>More Than Plants.<br /><em>A Greener Way of Living.</em></h2>
            <p className="lead">We believe that the right plant can change how a space feels, and the right guidance can turn anyone into a confident gardener.</p>
            <p>The Green Planet brings together beautiful plant collections, thoughtful recommendations, practical care guidance, and complete garden setup assistance. Every enquiry begins with your space, your needs, and the kind of green life you want to create.</p>
            <Link to="/about" className="text-link">Our approach <ArrowRight size={17} /></Link>
          </Reveal>
        </div>
      </section>

      <section className="bengal-story section-pad" aria-labelledby="bengal-story-title">
        <div className="container">
          <Reveal className="bengal-story__panel">
            <div className="bengal-story__media">
              <ImageWithFallback src="/images/gallery/nursery.webp" alt="A lush nursery filled with carefully grown plants" width="900" height="1000" sizes="(max-width: 767px) 92vw, 42vw" />
              <p lang="bn">বাড়ির কোণে একটুখানি সবুজ</p>
            </div>
            <div className="bengal-story__content">
              <span className="bengal-story__monogram" lang="bn" aria-hidden="true">গ</span>
              <p className="bengal-story__eyebrow" lang="bn">বাংলার মাটি · সবুজের টান</p>
              <h2 id="bengal-story-title" lang="bn">গাছ পাগলের দল</h2>
              <p className="bengal-story__lead" lang="bn">যাঁরা গাছকে শুধু সাজসজ্জা নয়, ঘরের একজন বলে মনে করেন—The Green Planet তাঁদেরই সবুজ আড্ডা। নতুন চারা থেকে স্বপ্নের বাগান, পাশে আছি আমরা।</p>
              <p className="bengal-story__translation">A green-hearted community for people who make room for nature in everyday life.</p>
              <WhatsAppLink message="নমস্কার The Green Planet! আমি ‘গাছ পাগলের দল’-এর একজন। গাছ ও বাগান সম্পর্কে আরও জানতে চাই।" className="button button--ivory" ariaLabel="সবুজ আড্ডায় যোগ দিতে WhatsApp খুলুন"><span lang="bn">সবুজ আড্ডায় যোগ দিন</span></WhatsAppLink>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="categories-section section-pad">
        <div className="container">
          <Reveal><SectionHeading eyebrow="Explore the collection" title="Find the Green That Feels Like You" copy="From quiet indoor corners to abundant terraces, discover plants for every kind of space." /></Reveal>
          <div className="category-grid">
            {categories.map((category, index) => (
              <Reveal key={category.id} className={`category-card category-card--${(index % 3) + 1}`} delay={(index % 4) * 0.06}>
                <ImageWithFallback src={category.image} alt={category.name} width="720" height="900" sizes="(max-width: 700px) 92vw, 44vw" />
                <div className="category-card__shade" />
                <div className="category-card__content"><span>0{index + 1}</span><h3>{category.name}</h3><p>{category.description}</p><Link to={`/plants?category=${category.id}`}>Explore collection <ArrowRight size={17} /></Link></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="featured-section section-pad">
        <div className="container">
          <Reveal className="split-heading"><SectionHeading eyebrow="Featured plants" title="Plants With Presence" copy="A considered selection of foliage, flowering, edible, and sculptural plants for Indian homes." /><Link to="/plants" className="text-link">View all plants <ArrowRight size={17} /></Link></Reveal>
          <div className="product-grid">{featuredPlants.slice(0, 6).map((plant, index) => <Reveal key={plant.id} delay={(index % 3) * 0.07}><ProductCard plant={plant} /></Reveal>)}</div>
        </div>
      </section>

      <section className="why-section section-pad">
        <div className="container why-grid">
          <Reveal className="why-image-wrap"><ImageWithFallback src="/images/hero/why-us.webp" alt="A thriving collection of plants in a thoughtfully designed garden" width="800" height="1100" /><div className="why-image-note"><MapPin size={20} /><p>Rooted in care.<br />Reaching homes across India.</p></div></Reveal>
          <div className="why-content">
            <Reveal><SectionHeading eyebrow="Why The Green Planet" title="Good Gardens Begin With Good Guidance" copy="We pair plant variety with honest, useful help so that your garden has the best possible start." /></Reveal>
            <div className="advantage-list">{advantages.map(({ icon: Icon, title, copy }, index) => <Reveal key={title} className="advantage-item" delay={(index % 3) * 0.06}><span><Icon /></span><div><h3>{title}</h3><p>{copy}</p></div></Reveal>)}</div>
          </div>
        </div>
      </section>

      <section className="services-preview section-pad">
        <div className="container">
          <Reveal><SectionHeading eyebrow="Garden services" title="From First Idea to Flourishing Garden" copy="Thoughtful help for new gardeners, evolving spaces, and complete garden transformations." light /></Reveal>
          <div className="service-list">{services.map((service, index) => <Reveal key={service.id} className="service-row" delay={index * 0.035}><span className="service-row__index">0{index + 1}</span><ImageWithFallback src={service.images[0]} alt={service.name} width="320" height="220" /><div><p>{service.eyebrow}</p><h3>{service.name}</h3></div><WhatsAppLink type="service" value={service.name} className="round-link" icon={false} ariaLabel={`Enquire about ${service.name} on WhatsApp`}><ArrowRight /></WhatsAppLink></Reveal>)}</div>
          <Link to="/services" className="button button--ivory services-all">Explore all services <ArrowRight size={18} /></Link>
        </div>
      </section>

      <section className="journal section-pad">
        <div className="container">
          <Reveal className="split-heading"><SectionHeading eyebrow="The knowledge centre" title="Grow With Confidence" copy="Practical notes for choosing plants, understanding their needs, and creating greener everyday spaces." /><Link to="/plant-care" className="text-link">Read all guides <ArrowRight size={17} /></Link></Reveal>
          <div className="journal-grid">{posts.slice(0, 3).map((post, index) => <Reveal key={post.id} className={`article-card ${index === 0 ? 'article-card--lead' : ''}`} delay={index * 0.08}><Link to={`/plant-care/${post.slug}`} className="article-card__image"><ImageWithFallback src={post.image} alt={post.title} width={index === 0 ? 900 : 600} height={index === 0 ? 720 : 430} /></Link><div className="article-card__meta"><span>{post.category}</span><span>{post.readTime}</span></div><h3><Link to={`/plant-care/${post.slug}`}>{post.title}</Link></h3><p>{post.excerpt}</p><Link to={`/plant-care/${post.slug}`} className="text-link">Read article <ArrowRight size={16} /></Link></Reveal>)}</div>
        </div>
      </section>

      <section className="gallery section-pad">
        <div className="container"><Reveal><SectionHeading eyebrow="Inside our green world" title="The Nursery Journal" copy="A visual glimpse of plants, garden spaces, seasonal colour, and the care behind each enquiry." align="center" /></Reveal></div>
        <div className="gallery-strip">{galleryItems.map((item, index) => <Reveal key={item.id} className={`gallery-item gallery-item--${(index % 3) + 1}`} delay={(index % 4) * 0.05}><button onClick={() => setLightboxIndex(index)} aria-label={`Open ${item.title} in image viewer`}><ImageWithFallback src={item.image} alt={item.title} width="700" height="850" /><span>{item.category}</span></button></Reveal>)}</div>
      </section>
      <Lightbox items={galleryItems} index={lightboxIndex} onClose={() => setLightboxIndex(null)} onChange={setLightboxIndex} />

      <section className="trust-section section-pad">
        <div className="container">
          <Reveal><SectionHeading eyebrow="Your stories belong here" title="Grown Together" copy="This section is ready for genuine customer stories, approved photographs, garden transformations, and delivery experiences." /></Reveal>
          <div className="testimonial-grid">{testimonials.map((item, index) => <Reveal key={item.id} className="testimonial-card" delay={index * 0.08}><ImageWithFallback src={item.image} alt="Sample customer content placeholder" width="520" height="460" /><div><span>{item.type}</span><blockquote>“{item.quote}”</blockquote><p>{item.customer} · {item.location}</p></div></Reveal>)}</div>
          <p className="placeholder-note">Sample content only. Replace with verified customer feedback and approved photographs before publishing.</p>
        </div>
      </section>
      <FinalCTA />
    </>
  )
}
