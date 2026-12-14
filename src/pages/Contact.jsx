import { Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react'
import SEO from '../components/SEO'
import PageHero from '../components/PageHero'
import WhatsAppLink from '../components/WhatsAppLink'
import Reveal from '../components/Reveal'
import { BUSINESS } from '../config/business'

const configured = (value) => value && !value.includes('X')

export default function Contact() {
  return (
    <>
      <SEO title="Contact" description="Contact The Green Planet for plant availability, personalised recommendations, gardening consultations, and delivery information." />
      <PageHero eyebrow="Let’s talk plants" title={<>Your Greener Space<br /><em>Starts Here</em></>} copy="Tell us what you are looking for, what kind of space you have, or where your gardening journey feels stuck." image="/images/hero/contact-hero.webp" />
      <section className="contact-page section-pad"><div className="container contact-grid">
        <Reveal className="contact-intro"><p className="eyebrow">Begin an enquiry</p><h2>The fastest way to reach us is on WhatsApp.</h2><p>Share photographs of your space, your city, and a short note about what you need. For plant enquiries, include the plant name or a screenshot.</p><WhatsAppLink className="button button--primary button--large"><Send size={18} /> Start a WhatsApp conversation</WhatsAppLink><p className="contact-note">WhatsApp opens in a new tab. Update the business number in <code>src/config/business.js</code> before launch.</p></Reveal>
        <Reveal className="contact-options" delay={0.1}>
          <div><span><MessageCircle /></span><h3>WhatsApp enquiries</h3><p>Plant availability, recommendations, services, and delivery questions.</p><WhatsAppLink className="text-link" icon={false}>Open WhatsApp</WhatsAppLink></div>
          <div><span><Phone /></span><h3>Phone</h3>{configured(BUSINESS.phone) ? <a className="text-link" href={`tel:+${BUSINESS.phone}`}>+{BUSINESS.phone}</a> : <p className="contact-placeholder">Add phone number in business.js</p>}</div>
          <div><span><Mail /></span><h3>Email</h3>{configured(BUSINESS.email) ? <a className="text-link" href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a> : <p className="contact-placeholder">Add email address in business.js</p>}</div>
          <div><span><MapPin /></span><h3>Nursery address</h3>{configured(BUSINESS.address) ? <p>{BUSINESS.address}</p> : <p className="contact-placeholder">Add verified address in business.js</p>}</div>
        </Reveal>
      </div></section>
      <section className="contact-band section-pad"><div className="container"><div><h2>What can we help you with?</h2><p>Plants · Home gardens · Balconies · Terraces · Plant care · Beginner guidance</p></div><WhatsAppLink className="button button--ivory">Tell us what you need</WhatsAppLink></div></section>
    </>
  )
}