import { useSearchParams } from 'react-router-dom'
import { Clock, ExternalLink, Info, Mail, MapPin, Phone } from 'lucide-react'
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
      'Submit an admissions or course enquiry to PrathamBridge, or connect using our contact details.',
    path: '/contact',
  })

  const [searchParams] = useSearchParams()
  const rawCourse = searchParams.get('course') || ''

  // Match either exact course title or slug gracefully
  const matchedCourse = COURSES.find(
    (c) =>
      c.title.toLowerCase() === rawCourse.trim().toLowerCase() ||
      c.slug.toLowerCase() === rawCourse.trim().toLowerCase()
  )
  const preselectedCourse = matchedCourse ? matchedCourse.title : rawCourse

  const { contact } = SITE_CONTENT

  return (
    <PageTransition>
      {/* Header */}
      <section className="border-b border-[#E2E8F0] bg-[#F6F8FA] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <Badge variant="brand">Admissions &amp; Student Support</Badge>
            <h1 className="mt-4 max-w-3xl font-display text-3xl font-extrabold tracking-tight text-[#171B26] sm:text-4xl lg:text-[2.6rem]">
              Connect With Our Academic Team
            </h1>
            <p className="mt-3.5 max-w-2xl text-base leading-relaxed text-[#526075] sm:text-lg">
              Have questions about course syllabi, track prerequisites, batch timings, or campus
              workshops? Send us an enquiry and our team will help guide your next step.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Contact Details + Enquiry Form */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Contact Info Column */}
            <div className="space-y-6 lg:col-span-5">
              <Reveal>
                <div className="rounded-2xl border border-[#E2E8F0] bg-[#FAFBFD] p-6 sm:p-8">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-display text-xl font-bold text-[#171B26]">
                      Contact Information
                    </h2>
                    {contact.isSample && <Badge variant="amber">Sample Details</Badge>}
                  </div>

                  {contact.isSample && (
                    <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#FDE68A] bg-[#FFFBEB] p-3.5 text-xs leading-relaxed text-[#92400E]">
                      <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{contact.sampleNotice}</span>
                    </div>
                  )}

                  <ul className="mt-6 space-y-5 text-sm">
                    <li className="flex items-start gap-3.5">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#1D4ED8]">
                        <Mail className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="font-medium text-[#171B26]">Email Address</p>
                        <a
                          href={`mailto:${contact.email}`}
                          className="mt-0.5 block break-all text-[#526075] hover:text-[#1D4ED8]"
                        >
                          {contact.email}
                        </a>
                      </div>
                    </li>

                    <li className="flex items-start gap-3.5">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#1D4ED8]">
                        <Phone className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="font-medium text-[#171B26]">Phone Number</p>
                        <a
                          href={`tel:${contact.phone.replace(/\s+/g, '')}`}
                          className="mt-0.5 block text-[#526075] hover:text-[#1D4ED8]"
                        >
                          {contact.phone}
                        </a>
                      </div>
                    </li>

                    <li className="flex items-start gap-3.5">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#1D4ED8]">
                        <MapPin className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="font-medium text-[#171B26]">Office Address</p>
                        <p className="mt-0.5 text-[#526075]">{contact.address}</p>
                      </div>
                    </li>

                    <li className="flex items-start gap-3.5">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#1D4ED8]">
                        <Clock className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="font-medium text-[#171B26]">Support Hours</p>
                        <p className="mt-0.5 text-[#526075]">{contact.officeHours}</p>
                      </div>
                    </li>
                  </ul>

                  <div className="mt-8 border-t border-[#E2E8F0] pt-6">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#526075]">
                      Social Profiles {contact.isSample ? '(Placeholder Links)' : ''}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {contact.socials.map((social) => (
                        <a
                          key={social.label}
                          href={social.href}
                          onClick={(e) => {
                            if (social.isPlaceholder) e.preventDefault()
                          }}
                          title={
                            social.isPlaceholder
                              ? `${social.label} link pending official URL`
                              : social.label
                          }
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-medium text-[#334155] transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
                        >
                          {social.label}
                          <ExternalLink className="h-3 w-3 opacity-70" aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <div className="rounded-2xl border border-[#1E3A5F] bg-[#0F213A] p-6 text-white">
                  <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#5EEAD4]">
                    Campus &amp; College Enquiries
                  </p>
                  <h3 className="mt-2 font-display text-lg font-bold text-white">
                    Looking for Technical Bootcamps or Workshops?
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    Mention your college name and preferred technical track in the form alongside
                    your message to coordinate student cohort discussions.
                  </p>
                </div>
              </Reveal>
            </div>

            {/* Right Interactive Form Column */}
            <div className="lg:col-span-7">
              <Reveal delay={0.06}>
                <EnquiryForm key={preselectedCourse} preselectedCourse={preselectedCourse} />
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  )
}
