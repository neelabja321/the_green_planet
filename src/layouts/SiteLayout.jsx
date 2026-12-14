import { Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import Header from '../components/Header'
import Footer from '../components/Footer'
import FloatingWhatsApp from '../components/FloatingWhatsApp'
import { BUSINESS } from '../config/business'

export default function SiteLayout() {
  const location = useLocation()
  const reduceMotion = useReducedMotion()
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Store',
    name: BUSINESS.name,
    description: 'Plant nursery and complete gardening solution brand serving customers across India.',
    slogan: BUSINESS.tagline,
  }
  return (
    <div className="site-shell">
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <Header />
      <main id="main-content">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={location.pathname} initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={reduceMotion ? {} : { opacity: 0 }} transition={{ duration: 0.22 }}>
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
      <FloatingWhatsApp />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </div>
  )
}