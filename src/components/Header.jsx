import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import Logo from './Logo'
import WhatsAppLink from './WhatsAppLink'
import { useLockBody } from '../hooks/useLockBody'

const links = [
  ['Home', '/'], ['Explore Plants', '/plants'], ['Our Services', '/services'],
  ['Plant Care', '/plant-care'], ['About Us', '/about'], ['Contact', '/contact'],
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useLockBody(open)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const desktopQuery = window.matchMedia('(min-width: 1024px)')
    const handleEscape = (event) => { if (event.key === 'Escape') setOpen(false) }
    const handleDesktop = (event) => { if (event.matches) setOpen(false) }
    window.addEventListener('keydown', handleEscape)
    desktopQuery.addEventListener('change', handleDesktop)
    return () => {
      window.removeEventListener('keydown', handleEscape)
      desktopQuery.removeEventListener('change', handleDesktop)
    }
  }, [])

  return (
    <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
      <div className="nav-shell">
        <Logo />
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map(([label, to]) => <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>)}
        </nav>
        <WhatsAppLink className="button nav-cta">WhatsApp <span className="nav-cta__long">Enquiry</span></WhatsAppLink>
        <button className="menu-toggle" type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'}>{open ? <X /> : <Menu />}</button>
      </div>
      <div id="mobile-menu" className={`mobile-menu ${open ? 'mobile-menu--open' : ''}`} aria-hidden={!open} inert={!open ? '' : undefined}>
        <nav aria-label="Mobile navigation">
          {links.map(([label, to], index) => <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpen(false)} style={{ '--delay': `${index * 45}ms` }}>{label}<span>0{index + 1}</span></NavLink>)}
          <WhatsAppLink className="button button--primary button--full">Start an enquiry</WhatsAppLink>
        </nav>
      </div>
    </header>
  )
}