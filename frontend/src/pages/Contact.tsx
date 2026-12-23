import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, Video, MessageSquare } from 'lucide-react'
import { submitEnquiry } from '../utils/api'
import type { EnquiryRequest, CourseSlug, TeachingMode } from '../types'
import { BRAND_NAME, CONTACT } from '../content/siteContent'

const COURSES: { slug: CourseSlug; label: string }[] = [
  { slug: 'naati-ccl-hindi',  label: 'NAATI CCL Hindi' },
  { slug: 'naati-ccl-telugu', label: 'NAATI CCL Telugu' },
  { slug: 'ielts',            label: 'IELTS' },
  { slug: 'pte',              label: 'PTE' },
  { slug: 'celpip',           label: 'CELPIP' },
  { slug: 'spoken-hindi',     label: 'Spoken Hindi' },
]

const MODES: { value: TeachingMode; label: string }[] = [
  { value: 'ONE_TO_ONE', label: '1-on-1 Sessions' },
  { value: 'GROUP',      label: 'Group Sessions' },
]

// Don't surface placeholder text to visitors
const hasEmail = CONTACT.email && !CONTACT.email.startsWith('[')

export default function Contact() {
  const [form, setForm] = useState({
    name:         '',
    phone:        '',
    email:        '',
    message:      '',
    courseSlug:   '' as CourseSlug | '',
    teachingMode: '' as TeachingMode | '',
    consent:      false,
  })
  const [errors,    setErrors]    = useState<Record<string, string>>({})
  const [loading,   setLoading]   = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const validate = () => {
    const e: Record<string, string> = {}
    if (!form.name.trim() || form.name.trim().length < 2)             e.name         = 'Please enter your full name'
    if (!form.phone.trim() || !/^\+?[0-9\s\-]{7,15}$/.test(form.phone)) e.phone     = 'Please enter a valid phone number'
    if (!form.courseSlug)                                               e.courseSlug   = 'Please select a course'
    if (!form.teachingMode)                                             e.teachingMode = 'Please select a session type'
    if (!form.consent)                                                  e.consent      = 'Please confirm you agree to be contacted'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    try {
      await submitEnquiry({
        name:         form.name.trim(),
        phone:        form.phone.trim(),
        email:        form.email.trim() || undefined,
        courseSlug:   form.courseSlug as CourseSlug,
        teachingMode: form.teachingMode as TeachingMode,
        message:      form.message.trim() || undefined,
        consent:      form.consent,
        sourcePage:   '/contact',
      } as EnquiryRequest)
      setSubmitted(true)
    } catch {
      setErrors({ submit: 'Something went wrong. Please call or message us on WhatsApp.' })
    } finally {
      setLoading(false)
    }
  }

  const set = <K extends keyof typeof form>(k: K, v: typeof form[K]) => {
    setForm((p) => ({ ...p, [k]: v }))
    if (errors[k]) setErrors((p) => ({ ...p, [k]: '' }))
  }

  return (
    <main className="min-h-screen bg-white" style={{ paddingTop: 76 }}>

      {/* ── Hero ──────────────────────────────────── */}
      <section className="py-16 lg:py-24 bg-[#F4F4F6]">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
            <h1
              className="font-heading font-bold text-[#1B1B1F] mb-4"
              style={{ fontSize: 'clamp(32px, 4.5vw, 56px)', letterSpacing: '-0.02em' }}
            >
              Get in Touch
            </h1>
            <p className="text-[18px] text-[#55555F] max-w-xl">
              Have a question or ready to start? Send a message and we'll be in touch within 24 hours.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Content ───────────────────────────────── */}
      <section className="py-16 lg:py-[112px] bg-white">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-[2fr_3fr] gap-12">

            {/* ── Contact info ──────────────────── */}
            <div>
              <h2 className="font-heading font-bold text-[22px] text-[#1B1B1F] mb-8">Contact</h2>

              <div className="space-y-6 mb-8">
                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 rounded-[12px] flex items-center justify-center flex-shrink-0"
                    style={{ background: '#F4F4F6' }}
                  >
                    <Phone size={16} className="text-[#7A1022]" />
                  </div>
                  <div>
                    <div className="text-[12px] text-[#55555F] mb-0.5">Phone / WhatsApp</div>
                    <a
                      href={`tel:${CONTACT.phoneRaw}`}
                      className="font-heading font-semibold text-[15px] text-[#1B1B1F] hover:text-[#7A1022] transition-colors"
                    >
                      {CONTACT.phone}
                    </a>
                  </div>
                </div>

                {/* Email — only if real value available */}
                {hasEmail && (
                  <div className="flex items-start gap-4">
                    <div
                      className="w-10 h-10 rounded-[12px] flex items-center justify-center flex-shrink-0"
                      style={{ background: '#F4F4F6' }}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7A1022" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                      </svg>
                    </div>
                    <div>
                      <div className="text-[12px] text-[#55555F] mb-0.5">Email</div>
                      <a
                        href={`mailto:${CONTACT.email}`}
                        className="font-heading font-semibold text-[15px] text-[#1B1B1F] hover:text-[#7A1022] transition-colors"
                      >
                        {CONTACT.email}
                      </a>
                    </div>
                  </div>
                )}

                {/* Classes via */}
                <div className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 rounded-[12px] flex items-center justify-center flex-shrink-0"
                    style={{ background: '#F4F4F6' }}
                  >
                    <Video size={16} className="text-[#7A1022]" />
                  </div>
                  <div>
                    <div className="text-[12px] text-[#55555F] mb-0.5">Classes via</div>
                    <div className="font-heading font-semibold text-[15px] text-[#1B1B1F]">Google Meet (online)</div>
                  </div>
                </div>
              </div>

              {/* WhatsApp CTA */}
              <a
                href={CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-5 py-4 rounded-[16px] text-white transition-opacity hover:opacity-90 mb-6"
                style={{ background: '#25D366' }}
              >
                <MessageSquare size={20} />
                <div>
                  <div className="font-heading font-semibold text-[14px]">Chat on WhatsApp</div>
                  <div className="text-[12px] opacity-80">Fastest way to reach us</div>
                </div>
              </a>

              {/* Time zones */}
              <div className="rounded-[16px] px-5 py-4 bg-[#F4F4F6] border border-[#E5E5EA] text-[14px] text-[#55555F]">
                <div className="font-heading font-semibold text-[14px] text-[#1B1B1F] mb-1">Time zones</div>
                Classes are available in IST and Australian time zones. Contact us to find a time that works for you.
              </div>
            </div>

            {/* ── Form ──────────────────────────── */}
            <div
              className="bg-white rounded-[24px] p-7 border border-[#E5E5EA]"
              style={{ boxShadow: '0 8px 24px rgba(0,0,0,0.08)' }}
            >
              {submitted ? (
                <div className="text-center py-12">
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
                    style={{ background: 'rgba(37,211,102,0.12)' }}
                  >
                    <svg className="w-7 h-7" style={{ color: '#25D366' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="font-heading font-bold text-[20px] text-[#1B1B1F] mb-2">Message received</h3>
                  <p className="text-[15px] text-[#55555F] mb-6">We'll get back to you within 24 hours.</p>
                  <button onClick={() => setSubmitted(false)} className="btn-primary px-8 py-3 text-[14px]">
                    Send another message
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="font-heading font-bold text-[22px] text-[#1B1B1F] mb-6">Send a message</h2>
                  <form onSubmit={handleSubmit} className="space-y-5" noValidate>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <Field label="Full name *" error={errors.name}>
                        <input
                          type="text"
                          placeholder="Your full name"
                          value={form.name}
                          onChange={(e) => set('name', e.target.value)}
                          className={inp(!!errors.name)}
                        />
                      </Field>
                      <Field label="Phone / WhatsApp *" error={errors.phone}>
                        <input
                          type="tel"
                          placeholder="+91 98765 43210"
                          value={form.phone}
                          onChange={(e) => set('phone', e.target.value)}
                          className={inp(!!errors.phone)}
                        />
                      </Field>
                    </div>

                    <Field label="Email (optional)">
                      <input
                        type="email"
                        placeholder="your@email.com"
                        value={form.email}
                        onChange={(e) => set('email', e.target.value)}
                        className={inp(false)}
                      />
                    </Field>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <Field label="Interested course *" error={errors.courseSlug}>
                        <select
                          value={form.courseSlug}
                          onChange={(e) => set('courseSlug', e.target.value as CourseSlug)}
                          className={inp(!!errors.courseSlug)}
                        >
                          <option value="">Select course…</option>
                          {COURSES.map((c) => <option key={c.slug} value={c.slug}>{c.label}</option>)}
                        </select>
                      </Field>
                      <Field label="Session type *" error={errors.teachingMode}>
                        <select
                          value={form.teachingMode}
                          onChange={(e) => set('teachingMode', e.target.value as TeachingMode)}
                          className={inp(!!errors.teachingMode)}
                        >
                          <option value="">Select type…</option>
                          {MODES.map((m) => <option key={m.value} value={m.value}>{m.label}</option>)}
                        </select>
                      </Field>
                    </div>

                    <Field label="Message (optional)">
                      <textarea
                        rows={4}
                        placeholder="Tell us about your goals or questions…"
                        value={form.message}
                        onChange={(e) => set('message', e.target.value)}
                        className={`${inp(false)} resize-none`}
                      />
                    </Field>

                    {/* Consent */}
                    <div>
                      <label className="flex items-start gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={form.consent}
                          onChange={(e) => set('consent', e.target.checked)}
                          className="mt-0.5 flex-shrink-0"
                          style={{ accentColor: '#7A1022' }}
                        />
                        <span className="text-[13px] leading-relaxed text-[#55555F]">
                          I agree to be contacted by {BRAND_NAME} regarding my enquiry.
                        </span>
                      </label>
                      {errors.consent && <p className="text-red-500 text-[12px] mt-1">{errors.consent}</p>}
                    </div>

                    {errors.submit && (
                      <p className="text-red-600 text-[13px] bg-red-50 rounded-[12px] px-4 py-3">{errors.submit}</p>
                    )}

                    <button
                      type="submit"
                      disabled={loading}
                      className="btn-primary w-full py-3.5 text-[15px] disabled:opacity-70"
                    >
                      {loading ? 'Sending…' : 'Send message'}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-[13px] font-medium text-[#1B1B1F] mb-1.5">{label}</label>
      {children}
      {error && <p className="text-red-500 text-[12px] mt-1">{error}</p>}
    </div>
  )
}

function inp(hasError: boolean) {
  return `input-field w-full py-2.5 text-[14px] ${hasError ? 'border-red-400 focus:ring-red-100' : ''}`
}
