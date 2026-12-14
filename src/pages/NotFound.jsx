import { ArrowLeft, Leaf } from 'lucide-react'
import { Link } from 'react-router-dom'
import SEO from '../components/SEO'

export default function NotFound() {
  return (
    <><SEO title="Page Not Found" /><section className="not-found"><div><Leaf /><p className="eyebrow">404 · A path less planted</p><h1>This page has<br /><em>not taken root.</em></h1><p>The page may have moved, or the address may be incomplete.</p><Link to="/" className="button button--primary"><ArrowLeft size={18} /> Return home</Link></div></section></>
  )
}