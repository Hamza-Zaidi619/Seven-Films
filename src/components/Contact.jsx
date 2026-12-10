import { ArrowUpRight, Globe2, Mail, MapPin, Phone } from 'lucide-react'
import { motion } from 'framer-motion'
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaVimeoV } from 'react-icons/fa'
import { contact, siteConfig } from '../data/siteData'
import BrandLockup from './BrandLockup'
import Reveal from './Reveal'
import { premiumEase } from '../motion/presets'
import GroupCompanies from './GroupCompanies'

const socialChannels = [
  { Icon: FaFacebookF, label: 'Facebook' },
  { Icon: FaInstagram, label: 'Instagram' },
  { Icon: FaLinkedinIn, label: 'LinkedIn', url: 'https://www.linkedin.com/company/sevenfilm/' },
  { Icon: FaVimeoV, label: 'Vimeo', url: 'https://vimeo.com/sevenfilm?fl=pp&fe=shin' },
]

const details = [
  // Kept for later publication; currently the phone row is not rendered.
  ...(siteConfig.showContactPhone ? [{
    icon: Phone,
    label: `Producer · ${contact.producer}`,
    value: contact.phone,
    href: `tel:${contact.phone.replace(/\s/g, '')}`,
  }] : []),
  {
    icon: Mail,
    label: 'Email',
    value: contact.email,
    href: `mailto:${contact.email}`,
  },
  {
    icon: Globe2,
    label: 'Website',
    value: contact.website,
    href: `https://${contact.website}`,
    external: true,
  },
  {
    icon: MapPin,
    label: 'Pakistan office',
    value: contact.address,
    href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.address)}`,
    external: true,
  },
]

export default function Contact() {
  return (
    <footer className="contact" id="contact">
      <div className="contact__media" aria-hidden="true">
        <img src="/assets/contact-film.jpeg" alt="" />
      </div>
      <div className="contact__red-wash" aria-hidden="true" />

      <div className="container contact__inner">
        <div className="contact__intro">
          <Reveal direction="left" distance={24}>
            <span className="contact__eyebrow">06 / Contact</span>
            <h2>Bring us the brief.<br /><span>We&apos;ll bring it to life.</span></h2>
          </Reveal>

          <Reveal className="contact__intro-note" direction="right" distance={20} delay={0.1}>
            <span>Pakistan</span>
            <strong className="contact__question">Do you have any questions?</strong>
            <p>Your global video production partner.</p>
          </Reveal>
        </div>

        <div className={`contact__panel contact__panel--compact${!siteConfig.showContactPeople || !siteConfig.showContactPhone ? ' contact__panel--private' : ''}`}>
          <Reveal className="contact__primary" direction="left" distance={20} delay={0.04}>
            <span className="contact__primary-kicker">Start a production enquiry</span>
            <a className="contact__email" href={`mailto:${contact.email}`}>
              <span>{contact.email}</span>
              <ArrowUpRight />
            </a>
            <p>Commercials, film, branded content and international production consultancy, guided by an experienced team.</p>
            {siteConfig.showContactPeople && (
              <div className="contact__people">
                <div><span>Proprietor</span><strong>{contact.owner}</strong></div>
                <div><span>Producer</span><strong>{contact.producer}</strong></div>
              </div>
            )}
          </Reveal>

          <div className="contact__directory contact__directory--rows" aria-label="Company contact details">
            {details.map((item, index) => {
              const Icon = item.icon
              return (
                <motion.a
                  key={item.label}
                  className="contact__detail contact__detail--row"
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noreferrer' : undefined}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 0.62, delay: 0.08 + index * 0.055, ease: premiumEase }}
                >
                  <div className="contact__detail-icon"><Icon size={16} /></div>
                  <div className="contact__detail-copy">
                    <small>{item.label}</small>
                    <strong>{item.value}</strong>
                  </div>
                  <ArrowUpRight className="contact__detail-arrow" size={16} />
                </motion.a>
              )
            })}
          </div>
        </div>

        <Reveal className="contact__socials contact__socials--rail" delay={0.08}>
          <div className="contact__socials-copy">
            <span>Connect / Social</span>
            <p>Facebook, Instagram, LinkedIn and Vimeo.</p>
          </div>
          <div className="contact__social-icons" aria-label="Seven Films social platforms">
            {socialChannels.map(({ Icon, label, url }) => {
              const contents = <><Icon aria-hidden="true" /><small>{label}</small></>
              return url ? (
                <a className="contact__social-icon" key={label} href={url} target="_blank" rel="noopener noreferrer" aria-label={`${label} (opens in a new tab)`}>{contents}</a>
              ) : (
                <span className="contact__social-icon" key={label} title={`${label} company URL to be connected`}>{contents}</span>
              )
            })}
          </div>
        </Reveal>

        <section className="contact__group" aria-label="Seven Films Group companies">
          <Reveal className="contact__group-heading">
            <div><span className="contact__eyebrow">The Seven Films group</span><h3>Our group companies.</h3></div>
            <p>Discover the companies <ArrowUpRight size={16} aria-hidden="true" /></p>
          </Reveal>
          <Reveal delay={0.08}><GroupCompanies /></Reveal>
        </section>

        <div className="contact__bottom">
          <div>
            <BrandLockup compact light />
            <span className="contact__tagline">Your global video production partner</span>
          </div>
          <span>© {new Date().getFullYear()} Seven Films</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  )
}
