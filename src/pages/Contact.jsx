import { useSearchParams } from 'react-router-dom'
import { Clock, ExternalLink, Mail, MapPin, Phone } from 'lucide-react'
import { SITE_CONTENT } from '../data/siteContent'
import { COURSES } from '../data/courses'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { PageTransition } from '../components/ui/PageTransition'
import { Badge } from '../components/ui/Badge'
import { Reveal } from '../components/ui/Reveal'
import { EnquiryForm } from '../components/forms/EnquiryForm'

export default function Contact() {
  useDocumentMeta({
    title: 'Contact & Apply',
    description:
      'Submit an admissions or course enquiry to PrathamBridge for curriculum details and batch guidance.',
    path: '/contact',
  })

  const [searchParams] = useSearchParams()
  const rawCourse = searchParams.get('course') || ''

  const matchedCourse = COURSES.find(
    (c) =>
      c.title.toLowerCase() === rawCourse.trim().toLowerCase() ||
      c.slug.toLowerCase() === rawCourse.trim().toLowerCase()
  )
  const preselectedCourse = matchedCourse ? matchedCourse.title : rawCourse

  const { contact } = SITE_CONTENT
  const hasDirectContact = Boolean(
    contact.email ||
      contact.phone ||
      contact.address ||
      contact.officeHours ||
      (contact.socials && contact.socials.length > 0)
  )

  return (
    <PageTransition>
      {/* Header */}
      <section className="border-b border-[#E4E0D8] bg-[#EFECE5] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <Badge variant="brand">Admissions &amp; Enquiries</Badge>
            <h1 className="mt-4 max-w-3xl font-display text-3xl font-extrabold tracking-tight text-[#141A24] sm:text-4xl lg:text-[2.6rem]">
              Connect With Us
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#4B5563]">
              Submit your course enquiry below and our team will help guide your next step.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Enquiry Section */}
      <section className="bg-[#F9F8F4] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {hasDirectContact ? (
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-5">
                <Reveal>
                  <div className="rounded-2xl border border-[#E4E0D8] bg-[#FFFFFF] p-6 sm:p-8">
                    <h2 className="font-display text-xl font-bold text-[#141A24]">
                      Contact Information
                    </h2>

                    <ul className="mt-6 space-y-5 text-sm">
                      {contact.email && (
                        <li className="flex items-start gap-3.5">
                          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E4E0D8] bg-white text-[#1A4B8C]">
                            <Mail className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <div>
                            <p className="font-medium text-[#141A24]">Email Address</p>
                            <a
                              href={`mailto:${contact.email}`}
                              className="mt-0.5 block break-all text-[#4B5563] hover:text-[#1A4B8C]"
                            >
                              {contact.email}
                            </a>
                          </div>
                        </li>
                      )}

                      {contact.phone && (
                        <li className="flex items-start gap-3.5">
                          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E4E0D8] bg-white text-[#1A4B8C]">
                            <Phone className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <div>
                            <p className="font-medium text-[#141A24]">Phone Number</p>
                            <a
                              href={`tel:${contact.phone.replace(/\s+/g, '')}`}
                              className="mt-0.5 block text-[#4B5563] hover:text-[#1A4B8C]"
                            >
                              {contact.phone}
                            </a>
                          </div>
                        </li>
                      )}

                      {contact.address && (
                        <li className="flex items-start gap-3.5">
                          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E4E0D8] bg-white text-[#1A4B8C]">
                            <MapPin className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <div>
                            <p className="font-medium text-[#141A24]">Office Address</p>
                            <p className="mt-0.5 text-[#4B5563]">{contact.address}</p>
                          </div>
                        </li>
                      )}

                      {contact.officeHours && (
                        <li className="flex items-start gap-3.5">
                          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E4E0D8] bg-white text-[#1A4B8C]">
                            <Clock className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <div>
                            <p className="font-medium text-[#141A24]">Support Hours</p>
                            <p className="mt-0.5 text-[#4B5563]">{contact.officeHours}</p>
                          </div>
                        </li>
                      )}
                    </ul>

                    {contact.socials && contact.socials.length > 0 && (
                      <div className="mt-8 border-t border-[#E4E0D8] pt-6">
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#4B5563]">
                          Social Profiles
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {contact.socials.map((social) => (
                            <a
                              key={social.label}
                              href={social.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E4E0D8] bg-white px-3 py-1.5 text-xs font-medium text-[#334155] transition-colors hover:border-[#1A4B8C] hover:text-[#1A4B8C]"
                            >
                              {social.label}
                              <ExternalLink className="h-3 w-3 opacity-70" aria-hidden="true" />
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </Reveal>
              </div>

              <div className="lg:col-span-7">
                <Reveal delay={0.06}>
                  <EnquiryForm key={preselectedCourse} preselectedCourse={preselectedCourse} />
                </Reveal>
              </div>
            </div>
          ) : (
            <div className="mx-auto max-w-3xl">
              <Reveal>
                <EnquiryForm key={preselectedCourse} preselectedCourse={preselectedCourse} />
              </Reveal>
            </div>
          )}
        </div>
      </section>
    </PageTransition>
  )
}
