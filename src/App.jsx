import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import SiteLayout from './layouts/SiteLayout'
import ScrollToTop from './components/ScrollToTop'

const Home = lazy(() => import('./pages/Home'))
const Plants = lazy(() => import('./pages/Plants'))
const PlantDetail = lazy(() => import('./pages/PlantDetail'))
const Services = lazy(() => import('./pages/Services'))
const PlantCare = lazy(() => import('./pages/PlantCare'))
const BlogDetail = lazy(() => import('./pages/BlogDetail'))
const About = lazy(() => import('./pages/About'))
const Contact = lazy(() => import('./pages/Contact'))
const Privacy = lazy(() => import('./pages/Privacy'))
const Delivery = lazy(() => import('./pages/Delivery'))
const NotFound = lazy(() => import('./pages/NotFound'))

function PageLoader() {
  return <div className="page-loader" role="status"><span className="sr-only">Loading page</span><i /><i /><i /></div>
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route element={<SiteLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/plants" element={<Plants />} />
            <Route path="/plants/:slug" element={<PlantDetail />} />
            <Route path="/services" element={<Services />} />
            <Route path="/plant-care" element={<PlantCare />} />
            <Route path="/plant-care/:slug" element={<BlogDetail />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/delivery" element={<Delivery />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </>
  )
}
