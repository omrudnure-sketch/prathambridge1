import { useId, useState } from 'react'
import { Link } from 'react-router-dom'
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react'
import { getCourseCategoriesSummary } from '../../data/courses'
import { validateEnquiryForm } from '../../utils/validation'
import { submitEnquiry } from '../../utils/submitEnquiry'
import { Button } from '../ui/Button'
import { cn } from '../../utils/cn'

const INITIAL_STATE = {
  fullName: '',
  email: '',
  phone: '',
  college: '',
  course: '',
  message: '',
  consent: false,
  botcheck: '',
}

export function EnquiryForm({ preselectedCourse = '' }) {
  const formId = useId()
  const categoriesSummary = getCourseCategoriesSummary()
  const [values, setValues] = useState({
    ...INITIAL_STATE,
    course: preselectedCourse || '',
  })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ type: 'idle', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target
    const nextValue = type === 'checkbox' ? checked : value
    setValues((prev) => ({ ...prev, [name]: nextValue }))

    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[name]
        return next
      })
    }
    if (status.type !== 'idle') {
      setStatus({ type: 'idle', message: '' })
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const validationErrors = validateEnquiryForm(values)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      setStatus({
        type: 'error',
        message: 'Please correct the highlighted fields before submitting.',
      })
      return
    }

    setIsSubmitting(true)
    setStatus({ type: 'idle', message: '' })

    try {
      const result = await submitEnquiry(values)
      if (result.ok) {
        setStatus({ type: 'success', message: result.message })
        setValues({ ...INITIAL_STATE, course: preselectedCourse || '' })
        setErrors({})
      } else {
        setStatus({ type: 'error', message: result.message })
      }
    } catch {
      setStatus({
        type: 'error',
        message:
          'Network error while sending your enquiry. Please check your internet connection and try again.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const inputClass = (fieldName) =>
    cn(
      'mt-1.5 w-full rounded-xl border bg-[var(--pb-card)] px-3.5 py-2.5 text-sm text-[#171B26] placeholder:text-[#667085] transition-colors focus:outline-none',
      errors[fieldName]
        ? 'border-[#DC2626] focus:border-[#DC2626]'
        : 'border-[var(--pb-border-strong)] focus:border-[var(--pb-brand)]'
    )

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-label="Course enquiry form"
      className="rounded-2xl border border-[var(--pb-border)] bg-[var(--pb-card)] p-6 shadow-[0_12px_36px_-18px_rgba(15,33,58,0.12)] sm:p-8"
    >
      <div className="border-b border-[var(--pb-border)] pb-5">
        <h2 className="font-display text-xl font-bold text-[#171B26] sm:text-2xl">
          Program Enquiry &amp; Application
        </h2>
        <p className="mt-1.5 text-sm text-[#526075]">
          Share your details and preferred track. We will reply with upcoming batch schedules and
          program guidance.
        </p>
      </div>

      {/* Honeypot spam protection field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${formId}-botcheck`}>Leave this field empty</label>
        <input
          id={`${formId}-botcheck`}
          type="text"
          name="botcheck"
          value={values.botcheck}
          onChange={handleChange}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {status.type === 'success' && (
        <div
          role="status"
          className="mt-6 flex items-start gap-3 rounded-xl border border-[#A7F3D0] bg-[#ECFDF5] p-4 text-sm text-[#065F46] dark:border-emerald-500/35 dark:bg-emerald-950/45 dark:text-emerald-200"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#059669] dark:text-emerald-400" aria-hidden="true" />
          <div>
            <p className="font-semibold">Enquiry Submitted Successfully</p>
            <p className="mt-1 text-xs leading-relaxed sm:text-sm">{status.message}</p>
          </div>
        </div>
      )}

      {status.type === 'error' && (
        <div
          role="alert"
          className="mt-6 flex items-start gap-3 rounded-xl border border-[#FECACA] bg-[#FEF2F2] p-4 text-sm text-[#991B1B] dark:border-red-500/35 dark:bg-red-950/45 dark:text-red-200"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#DC2626] dark:text-red-400" aria-hidden="true" />
          <div>
            <p className="font-semibold">Unable to Submit Enquiry</p>
            <p className="mt-1 text-xs leading-relaxed sm:text-sm">{status.message}</p>
          </div>
        </div>
      )}

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        {/* Full Name */}
        <div>
          <label htmlFor={`${formId}-fullName`} className="block text-sm font-medium text-[#171B26]">
            Full Name <span className="text-[#DC2626]">*</span>
          </label>
          <input
            id={`${formId}-fullName`}
            name="fullName"
            type="text"
            required
            autoComplete="name"
            placeholder="e.g., Aarav Sharma"
            value={values.fullName}
            onChange={handleChange}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? `${formId}-fullName-error` : undefined}
            className={inputClass('fullName')}
          />
          {errors.fullName && (
            <p id={`${formId}-fullName-error`} className="mt-1.5 text-xs text-[#DC2626]">
              {errors.fullName}
            </p>
          )}
        </div>

        {/* Email Address */}
        <div>
          <label htmlFor={`${formId}-email`} className="block text-sm font-medium text-[#171B26]">
            Email Address <span className="text-[#DC2626]">*</span>
          </label>
          <input
            id={`${formId}-email`}
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="e.g., student@college.edu"
            value={values.email}
            onChange={handleChange}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${formId}-email-error` : undefined}
            className={inputClass('email')}
          />
          {errors.email && (
            <p id={`${formId}-email-error`} className="mt-1.5 text-xs text-[#DC2626]">
              {errors.email}
            </p>
          )}
        </div>

        {/* Phone Number */}
        <div>
          <label htmlFor={`${formId}-phone`} className="block text-sm font-medium text-[#171B26]">
            Phone Number <span className="text-[#DC2626]">*</span>
          </label>
          <input
            id={`${formId}-phone`}
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder="e.g., +91 98765 43210"
            value={values.phone}
            onChange={handleChange}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? `${formId}-phone-error` : undefined}
            className={inputClass('phone')}
          />
          {errors.phone && (
            <p id={`${formId}-phone-error`} className="mt-1.5 text-xs text-[#DC2626]">
              {errors.phone}
            </p>
          )}
        </div>

        {/* College Name */}
        <div>
          <label htmlFor={`${formId}-college`} className="block text-sm font-medium text-[#171B26]">
            College / University Name <span className="text-[#DC2626]">*</span>
          </label>
          <input
            id={`${formId}-college`}
            name="college"
            type="text"
            required
            placeholder="e.g., Institute of Engineering & Tech"
            value={values.college}
            onChange={handleChange}
            aria-invalid={Boolean(errors.college)}
            aria-describedby={errors.college ? `${formId}-college-error` : undefined}
            className={inputClass('college')}
          />
          {errors.college && (
            <p id={`${formId}-college-error`} className="mt-1.5 text-xs text-[#DC2626]">
              {errors.college}
            </p>
          )}
        </div>
      </div>

      {/* Interested Course */}
      <div className="mt-5">
        <label htmlFor={`${formId}-course`} className="block text-sm font-medium text-[#171B26]">
          Interested Course <span className="text-[#DC2626]">*</span>
        </label>
        <select
          id={`${formId}-course`}
          name="course"
          required
          value={values.course}
          onChange={handleChange}
          aria-invalid={Boolean(errors.course)}
          aria-describedby={errors.course ? `${formId}-course-error` : undefined}
          className={inputClass('course')}
        >
          <option value="">Select a course or counselling option...</option>
          <option value="General Counselling / Track Guidance">
            General Counselling / Help Me Choose a Track
          </option>
          {categoriesSummary.map((group) => (
            <optgroup key={group.name} label={group.name}>
              {group.courses.map((course) => (
                <option key={course.slug} value={course.title}>
                  {course.title}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
        {errors.course && (
          <p id={`${formId}-course-error`} className="mt-1.5 text-xs text-[#DC2626]">
            {errors.course}
          </p>
        )}
      </div>

      {/* Message */}
      <div className="mt-5">
        <label htmlFor={`${formId}-message`} className="block text-sm font-medium text-[#171B26]">
          Message <span className="text-[#DC2626]">*</span>
        </label>
        <textarea
          id={`${formId}-message`}
          name="message"
          rows={4}
          required
          placeholder="Tell us your current semester or experience level, and what you would like to know about the program..."
          value={values.message}
          onChange={handleChange}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? `${formId}-message-error` : undefined}
          className={inputClass('message')}
        />
        {errors.message && (
          <p id={`${formId}-message-error`} className="mt-1.5 text-xs text-[#DC2626]">
            {errors.message}
          </p>
        )}
      </div>

      {/* Privacy Consent */}
      <div className="mt-5">
        <label className="flex items-start gap-3 text-xs leading-relaxed text-[#526075] cursor-pointer sm:text-sm">
          <input
            id={`${formId}-consent`}
            name="consent"
            type="checkbox"
            checked={values.consent}
            onChange={handleChange}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? `${formId}-consent-error` : undefined}
            className="mt-1 h-4 w-4 rounded border-[var(--pb-border-strong)] text-[var(--pb-brand-text)] focus:ring-[var(--pb-brand)]"
          />
          <span>
            I agree to share my enquiry details so PrathamBridge can contact me regarding course
            information, in line with the{' '}
            <Link to="/privacy-policy" className="font-medium text-[var(--pb-brand-text)] underline">
              Privacy Policy
            </Link>
            . <span className="text-[#DC2626]">*</span>
          </span>
        </label>
        {errors.consent && (
          <p id={`${formId}-consent-error`} className="mt-1.5 text-xs text-[#DC2626]">
            {errors.consent}
          </p>
        )}
      </div>

      <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--pb-border)] pt-6">
        <p className="text-xs text-[#667085]">
          All fields marked <span className="text-[#DC2626]">*</span> are required.
        </p>
        <Button type="submit" variant="primary" size="lg" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending Enquiry...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              Submit Enquiry
            </>
          )}
        </Button>
      </div>
    </form>
  )
}
