import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone, ExternalLink } from 'lucide-react'
import { SITE_CONTENT } from '../../data/siteContent'
import { BrandLogo } from './BrandLogo'

export function Footer() {
  const { brand, contact, footer } = SITE_CONTENT

  return (
    <footer className="border-t border-[#1E3354] bg-[#0F213A] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-block rounded-lg">
              <BrandLogo dark />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              {footer.companySummary}
            </p>
            {contact.isSample && (
              <p className="mt-4 inline-block rounded-md border border-slate-700 bg-slate-900/50 px-2.5 py-1 text-[11px] font-medium text-slate-300">
                Sample brand mark &amp; contact details shown pending final confirmation
              </p>
            )}
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {footer.quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Course Categories */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-white">
              Program Tracks
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {footer.featuredTracks.map((track) => (
                <li key={track.label}>
                  <Link
                    to={track.path}
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    {track.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-white">
              Contact {contact.isSample ? '(Sample)' : ''}
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#5EEAD4]" aria-hidden="true" />
                <a
                  href={`mailto:${contact.email}`}
                  className="break-all text-slate-300 transition-colors hover:text-white"
                >
                  {contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#5EEAD4]" aria-hidden="true" />
                <a
                  href={`tel:${contact.phone.replace(/\s+/g, '')}`}
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  {contact.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#5EEAD4]" aria-hidden="true" />
                <span className="text-slate-300">{contact.address}</span>
              </li>
            </ul>

            <div className="mt-5 flex flex-wrap gap-2">
              {contact.socials.map((social) => (
                <Link
                  key={social.label}
                  to="/contact"
                  title={`${social.label} (Official social link updating soon)`}
                  className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-slate-800/60 px-2.5 py-1 text-xs font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white"
                >
                  {social.label}
                  <ExternalLink className="h-3 w-3 opacity-70" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-800 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            © {brand.copyrightYear} {brand.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link to="/privacy-policy" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link to="/contact" className="transition-colors hover:text-white">
              Admissions &amp; Enquiries
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
