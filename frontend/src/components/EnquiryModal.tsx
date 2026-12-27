import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, CheckCircle, Loader2, ChevronRight } from 'lucide-react'
import { submitEnquiry } from '../utils/api'
import type { TeachingMode, CourseSlug } from '../types'
import { CONTACT, BRAND_NAME } from '../content/siteContent'

/* ─── Constants ──────────────────────────────────────── */

const COUNTRY_CODES = [
  { code: '+91',  iso: 'in', name: 'India' },
  { code: '+61',  iso: 'au', name: 'Australia' },
  { code: '+64',  iso: 'nz', name: 'New Zealand' },
  { code: '+1',   iso: 'ca', name: 'Canada / USA' },
  { code: '+44',  iso: 'gb', name: 'UK' },
  { code: '+65',  iso: 'sg', name: 'Singapore' },
  { code: '+971', iso: 'ae', name: 'UAE' },
  { code: '+60',  iso: 'my', name: 'Malaysia' },
]

const COURSES: { slug: CourseSlug; label: string }[] = [
  { slug: 'naati-ccl-hindi',  label: 'NAATI CCL Hindi' },
  { slug: 'naati-ccl-telugu', label: 'NAATI CCL Telugu' },
  { slug: 'ielts',            label: 'IELTS' },
  { slug: 'pte',              label: 'PTE' },
  { slug: 'celpip',           label: 'CELPIP' },
  { slug: 'spoken-hindi',     label: 'Spoken Hindi' },
]

const MODES: { value: TeachingMode; label: string; desc: string }[] = [
  { value: 'ONE_TO_ONE', label: '1-on-1',  desc: 'Personalised attention, flexible schedule' },
  { value: 'GROUP',      label: 'Group',   desc: 'Collaborative learning, cost-effective' },
]

const AUTO_POPUP_KEY    = 'vaishnavi_popup_v1'
const AUTO_POPUP_DAYS   = 7
const AUTO_POPUP_SCROLL = 50

/* ─── Props ──────────────────────────────────────────── */

interface Props {
  isOpen: boolean
  onClose: () => void
  defaultCourse?: CourseSlug | ''
  defaultMode?:   TeachingMode | ''
}

/* ─── Component ──────────────────────────────────────── */

export default function EnquiryModal({
  isOpen, onClose, defaultCourse = '', defaultMode = '',
}: Props) {
  const [step,    setStep]    = useState<1 | 2>(1)
  const [courses, setCourses] = useState<CourseSlug[]>(defaultCourse ? [defaultCourse as CourseSlug] : [])
  const [mode,    setMode]    = useState<TeachingMode | ''>(defaultMode)
  const [name,        setName]        = useState('')
  const [countryCode, setCountryCode] = useState('+91')
  const [phone,       setPhone]       = useState('')
  const [email,   setEmail]   = useState('')
  const [message, setMessage] = useState('')
  const [consent, setConsent] = useState(false)
  const [honey,   setHoney]   = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [errors,  setErrors]  = useState<Record<string, string>>({})
  const firstFocusRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (isOpen) {
      setStep(1)
      setCourses(defaultCourse ? [defaultCourse as CourseSlug] : [])
      setMode(defaultMode)
      setName(''); setCountryCode('+91'); setPhone(''); setEmail(''); setMessage('')
      setConsent(false); setHoney(''); setErrors({}); setSuccess(false)
      document.body.style.overflow = 'hidden'
      setTimeout(() => firstFocusRef.current?.focus(), 50)
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [isOpen, defaultCourse, defaultMode])

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [isOpen, onClose])

  const toggleCourse = (slug: CourseSlug) => {
    setCourses((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    )
  }

  const goStep2 = () => {
    const e: Record<string, string> = {}
    if (courses.length === 0) e.course = 'Please select at least one course'
    if (!mode)                e.mode   = 'Please select a session type'
    setErrors(e)
    if (Object.keys(e).length === 0) setStep(2)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (honey) return
    const e2: Record<string, string> = {}
    if (!name.trim() || name.trim().length < 2) e2.name = 'Please enter your full name'
    if (!phone.trim() || !/^[0-9\s\-]{6,14}$/.test(phone.trim())) e2.phone = 'Please enter a valid phone number'
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e2.email = 'Please enter a valid email address'
    if (!consent) e2.consent = 'Please confirm you agree to be contacted'
    setErrors(e2)
    if (Object.keys(e2).length > 0) return
    setLoading(true)
    try {
      await submitEnquiry({
        name: name.trim(), phone: `${countryCode}${phone.trim()}`,
        email: email.trim(),
        courseSlug: courses[0] as CourseSlug, teachingMode: mode as TeachingMode,
        message: [courses.length > 1 ? `Courses: ${courseNames}` : '', message.trim()].filter(Boolean).join('\n') || undefined,
        consent,
        sourcePage: window.location.pathname, _honeypot: honey,
      })
      setSuccess(true)
    } catch {
      setErrors({ submit: 'Something went wrong. Please call or message us on WhatsApp.' })
    } finally {
      setLoading(false)
    }
  }

  const courseNames = courses.map((s) => COURSES.find((c) => c.slug === s)?.label ?? s).join(', ')
  const modeName    = MODES.find((m) => m.value === mode)?.label ?? ''
  const waMsg       = `Hi, I'd like to book a free demo for ${courseNames}${modeName ? ` (${modeName})` : ''}.`
  const waUrl       = `${CONTACT.whatsappUrl}?text=${encodeURIComponent(waMsg)}`

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center sm:p-4"
          role="dialog" aria-modal="true" aria-label="Book a free demo session"
          onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
        >
          <div className="absolute inset-0 bg-black/50" aria-hidden="true" />

          <motion.div
            initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 32 }}
            transition={{ duration: 0.25, type: 'spring', damping: 28 }}
            className="relative bg-white w-full sm:max-w-md sm:rounded-[24px] overflow-hidden max-h-[95dvh] overflow-y-auto modal-sheet"
            style={{ boxShadow: '0 24px 64px rgba(0,0,0,0.18)' }}
          >
            {/* Header */}
            <div className="sticky top-0 z-10 px-6 py-4 flex items-start justify-between bg-[#7A1022]">
              <div>
                <h2 className="font-heading font-bold text-white text-[18px]">
                  {success ? 'You\'re on the list!' : 'Book a free demo'}
                </h2>
                {!success && (
                  <p className="text-[14px] mt-0.5" style={{ color: 'rgba(255,255,255,0.65)' }}>
                    Step {step} of 2 — {step === 1 ? 'Choose your course' : 'Your details'}
                  </p>
                )}
              </div>
              <button
                onClick={onClose}
                className="text-white/60 hover:text-white transition-colors p-1 rounded"
                aria-label="Close"
              >
                <X size={20} />
              </button>
            </div>

            {/* Progress bar */}
            {!success && (
              <div className="h-1 w-full bg-[#E5E5EA]">
                <div
                  className="h-full transition-all duration-300 bg-[#F2B01E]"
                  style={{ width: step === 1 ? '50%' : '100%' }}
                />
              </div>
            )}

            {/* Body */}
            <div className="p-6">
              {success ? (
                <SuccessView courseNames={courseNames} modeName={modeName} waUrl={waUrl} onClose={onClose} />
              ) : step === 1 ? (
                <Step1
                  courses={courses} mode={mode} errors={errors}
                  onToggleCourse={toggleCourse} onMode={setMode} onNext={goStep2}
                  firstFocusRef={firstFocusRef}
                />
              ) : (
                <Step2
                  name={name} countryCode={countryCode} phone={phone}
                  email={email} message={message}
                  consent={consent} honey={honey} errors={errors} loading={loading}
                  courseNames={courseNames} modeName={modeName}
                  onBack={() => setStep(1)} onName={setName}
                  onCountryCode={setCountryCode} onPhone={setPhone}
                  onEmail={setEmail} onMessage={setMessage} onConsent={setConsent}
                  onHoney={setHoney} onSubmit={handleSubmit}
                />
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/* ─── Step 1 ─────────────────────────────────────────── */

function Step1({
  courses, mode, errors, onToggleCourse, onMode, onNext, firstFocusRef,
}: {
  courses: CourseSlug[]; mode: TeachingMode | ''; errors: Record<string, string>
  onToggleCourse: (v: CourseSlug) => void; onMode: (v: TeachingMode | '') => void
  onNext: () => void; firstFocusRef: React.RefObject<HTMLButtonElement>
}) {
  return (
    <div className="space-y-5">
      <div>
        <label className="block text-[15px] font-medium mb-1 text-[#1B1B1F]">
          Which course are you interested in?
        </label>
        <p className="text-[13px] text-[#55555F] mb-3">You can select multiple courses.</p>
        <div className="grid grid-cols-2 gap-2">
          {COURSES.map((c) => {
            const selected = courses.includes(c.slug)
            return (
              <button
                key={c.slug}
                ref={c.slug === COURSES[0].slug ? firstFocusRef : undefined}
                type="button"
                onClick={() => onToggleCourse(c.slug)}
                className="py-2.5 px-3 rounded-[12px] text-[14px] font-medium text-left transition-all flex items-center gap-2"
                style={
                  selected
                    ? { background: '#7A1022', color: 'white', border: '2px solid #7A1022' }
                    : { background: 'white', border: '2px solid #E5E5EA', color: '#1B1B1F' }
                }
              >
                <span
                  className="flex-shrink-0 w-4 h-4 rounded-[4px] border flex items-center justify-center"
                  style={selected ? { background: 'rgba(255,255,255,0.25)', borderColor: 'rgba(255,255,255,0.4)' } : { borderColor: '#D1D1D6' }}
                >
                  {selected && (
                    <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                      <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  )}
                </span>
                {c.label}
              </button>
            )
          })}
        </div>
        {errors.course && <p className="text-red-500 text-[13px] mt-1">{errors.course}</p>}
      </div>

      <div>
        <label className="block text-[15px] font-medium mb-3 text-[#1B1B1F]">
          Preferred session type
        </label>
        <div className="grid grid-cols-2 gap-3">
          {MODES.map((m) => (
            <button
              key={m.value}
              type="button"
              onClick={() => onMode(m.value)}
              className="py-3 px-4 rounded-[12px] text-left transition-all"
              style={
                mode === m.value
                  ? { background: '#7A1022', border: '2px solid #7A1022', color: 'white' }
                  : { background: 'white', border: '2px solid #E5E5EA', color: '#1B1B1F' }
              }
            >
              <div className="text-[14px] font-semibold font-heading">{m.label}</div>
              <div className="text-[13px] mt-0.5 opacity-70">{m.desc}</div>
            </button>
          ))}
        </div>
        {errors.mode && <p className="text-red-500 text-[13px] mt-1">{errors.mode}</p>}
      </div>

      <button
        type="button" onClick={onNext}
        className="btn-primary w-full py-3.5 text-[15px] flex items-center justify-center gap-2"
      >
        Continue <ChevronRight size={16} />
      </button>
    </div>
  )
}

/* ─── Step 2 ─────────────────────────────────────────── */

function Step2({
  name, countryCode, phone, email, message, consent, honey, errors, loading,
  courseNames, modeName, onBack, onName, onCountryCode, onPhone, onEmail, onMessage,
  onConsent, onHoney, onSubmit,
}: {
  name: string; countryCode: string; phone: string; email: string; message: string
  consent: boolean; honey: string; errors: Record<string, string>
  loading: boolean; courseNames: string; modeName: string
  onBack: () => void; onName: (v: string) => void
  onCountryCode: (v: string) => void; onPhone: (v: string) => void
  onEmail: (v: string) => void; onMessage: (v: string) => void
  onConsent: (v: boolean) => void; onHoney: (v: string) => void
  onSubmit: (e: React.FormEvent) => void
}) {
  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      {/* Step 1 summary */}
      <div className="rounded-[12px] px-4 py-3 text-[14px] bg-[#F4F4F6] flex items-start gap-2">
        <div className="flex-1 min-w-0">
          <span className="font-medium text-[#1B1B1F]">{courseNames}</span>
          {modeName && <><span className="text-[#55555F]"> · </span><span className="text-[#7A1022]">{modeName}</span></>}
        </div>
        <button type="button" onClick={onBack} className="flex-shrink-0 text-[13px] underline text-[#7A1022]">
          Change
        </button>
      </div>

      <Field label="Full name *" error={errors.name}>
        <input type="text" autoComplete="name" placeholder="e.g. Priya Sharma"
          value={name} onChange={(e) => onName(e.target.value)}
          className={`input-field ${errors.name ? 'border-red-500 focus:border-red-500 focus:ring-red-100' : ''}`} />
      </Field>

      <Field label="Phone / WhatsApp *" error={errors.phone}>
        <div className={`flex rounded-[10px] border overflow-hidden ${errors.phone ? 'border-red-500' : 'border-[#D1D1D6]'} focus-within:border-[#7A1022] focus-within:ring-2 focus-within:ring-[#7A102220] transition-all`}>
          <CountryCodePicker value={countryCode} onChange={onCountryCode} />
          <input
            type="tel" autoComplete="tel" placeholder="98765 43210"
            value={phone} onChange={(e) => onPhone(e.target.value)}
            className="flex-1 px-3 py-2.5 text-[14px] outline-none bg-white text-[#1B1B1F] placeholder:text-[#AEAEB2]"
          />
        </div>
      </Field>

      <Field label="Email *" error={errors.email}>
        <input type="email" autoComplete="email" placeholder="your@email.com"
          value={email} onChange={(e) => onEmail(e.target.value)}
          className={`input-field ${errors.email ? 'border-red-500 focus:border-red-500 focus:ring-red-100' : ''}`} />
      </Field>

      <Field label="Message (optional)">
        <textarea rows={3} placeholder="Your current level, goals or questions…"
          value={message} onChange={(e) => onMessage(e.target.value)}
          className="input-field resize-none" />
      </Field>

      {/* Spam trap */}
      <div style={{ position: 'absolute', left: '-9999px' }} aria-hidden="true">
        <label htmlFor="__hp">Leave blank</label>
        <input id="__hp" type="text" tabIndex={-1} autoComplete="off"
          value={honey} onChange={(e) => onHoney(e.target.value)} />
      </div>

      {/* Consent */}
      <div>
        <label className="flex items-start gap-3 cursor-pointer">
          <input type="checkbox" checked={consent}
            onChange={(e) => onConsent(e.target.checked)}
            className="mt-0.5 flex-shrink-0" style={{ accentColor: '#7A1022' }} />
          <span className="text-[13px] leading-relaxed text-[#55555F]">
            I agree to be contacted by {BRAND_NAME} regarding my enquiry.
          </span>
        </label>
        {errors.consent && <p className="text-red-500 text-[13px] mt-1">{errors.consent}</p>}
      </div>

      {errors.submit && (
        <p className="text-red-600 text-[14px] bg-red-50 rounded-[12px] px-4 py-3">{errors.submit}</p>
      )}

      <button type="submit" disabled={loading}
        className="btn-primary w-full py-3.5 text-[15px] flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed">
        {loading && <Loader2 size={16} className="animate-spin" />}
        {loading ? 'Sending…' : 'Request my free demo'}
      </button>
    </form>
  )
}

/* ─── Success ────────────────────────────────────────── */

function SuccessView({
  courseNames, modeName, waUrl, onClose,
}: { courseNames: string; modeName: string; waUrl: string; onClose: () => void }) {
  return (
    <div className="text-center py-4">
      <CheckCircle size={52} className="mx-auto mb-4 text-[#25D366]" />
      <h3 className="font-heading text-[20px] font-bold mb-2 text-[#1B1B1F]">Request sent!</h3>
      <p className="text-[15px] leading-relaxed mb-2 text-[#55555F]">
        {`We'll be in touch within 24 hours to schedule your free ${courseNames}${modeName ? ` (${modeName})` : ''} demo.`}
      </p>
      <p className="text-[14px] mb-6 text-[#55555F]">
        WhatsApp is the fastest way to reach us in the meantime.
      </p>
      <div className="flex flex-col gap-3">
        <a href={waUrl} target="_blank" rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 py-3 rounded-[12px] text-white text-[15px] font-semibold"
          style={{ background: '#25D366' }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
          Message us on WhatsApp
        </a>
        <button onClick={onClose} className="text-[14px] underline text-[#7A1022]">Close</button>
      </div>
    </div>
  )
}

/* ─── Auto popup hook ────────────────────────────────── */

export function useAutoPopup(): { autoOpen: boolean; dismissAuto: () => void } {
  const [autoOpen, setAutoOpen] = useState(false)

  const dismissAuto = useCallback(() => {
    setAutoOpen(false)
    localStorage.setItem(AUTO_POPUP_KEY, String(Date.now()))
  }, [])

  useEffect(() => {
    const last = Number(localStorage.getItem(AUTO_POPUP_KEY) ?? 0)
    if ((Date.now() - last) / 86_400_000 < AUTO_POPUP_DAYS) return
    let triggered = false
    const onScroll = () => {
      if (triggered) return
      const pct = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100
      if (pct >= AUTO_POPUP_SCROLL) {
        triggered = true
        setAutoOpen(true)
        window.removeEventListener('scroll', onScroll)
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return { autoOpen, dismissAuto }
}

/* ─── Country Code Picker ────────────────────────────── */

function FlagImg({ iso }: { iso: string }) {
  return (
    <img
      src={`https://flagcdn.com/20x15/${iso}.png`}
      width={20} height={15}
      alt={iso.toUpperCase()}
      className="rounded-[2px] flex-shrink-0 object-cover"
    />
  )
}

function CountryCodePicker({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const [open, setOpen] = useState(false)
  const [dropPos, setDropPos] = useState({ top: 0, left: 0, width: 0 })
  const btnRef = useRef<HTMLButtonElement>(null)
  const selected = COUNTRY_CODES.find((c) => c.code === value) ?? COUNTRY_CODES[0]

  const openDropdown = () => {
    if (btnRef.current) {
      const r = btnRef.current.getBoundingClientRect()
      setDropPos({ top: r.bottom + 4, left: r.left, width: 200 })
    }
    setOpen(true)
  }

  useEffect(() => {
    if (!open) return
    const handler = (e: MouseEvent) => {
      if (btnRef.current && !btnRef.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [open])

  return (
    <div className="relative flex-shrink-0">
      <button
        ref={btnRef}
        type="button"
        onClick={open ? () => setOpen(false) : openDropdown}
        className="flex items-center gap-1.5 bg-[#F4F4F6] px-3 py-2.5 h-full border-r border-[#D1D1D6] text-[14px] text-[#1B1B1F] outline-none cursor-pointer hover:bg-[#EBEBEF] transition-colors"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Select country code"
      >
        <FlagImg iso={selected.iso} />
        <span className="font-medium">{selected.code}</span>
        <svg width="10" height="6" viewBox="0 0 10 6" fill="none" className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`}>
          <path d="M1 1l4 4 4-4" stroke="#55555F" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>

      {open && (
        <div
          role="listbox"
          className="fixed bg-white border border-[#E5E5EA] rounded-[12px] shadow-xl overflow-hidden"
          style={{ top: dropPos.top, left: dropPos.left, width: dropPos.width, zIndex: 9999 }}
        >
          {COUNTRY_CODES.map((c) => (
            <button
              key={c.code + c.name}
              type="button"
              role="option"
              aria-selected={c.code === value}
              onClick={() => { onChange(c.code); setOpen(false) }}
              className={`flex items-center gap-2.5 w-full px-3 py-2.5 text-left text-[13px] hover:bg-[#F4F4F6] transition-colors ${c.code === value ? 'bg-[#FDF2F4] text-[#7A1022] font-semibold' : 'text-[#1B1B1F]'}`}
            >
              <FlagImg iso={c.iso} />
              <span className="flex-1">{c.name}</span>
              <span className="text-[#55555F] font-medium">{c.code}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

/* ─── Helpers ────────────────────────────────────────── */

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-[14px] font-medium mb-1.5 text-[#1B1B1F]">{label}</label>
      {children}
      {error && <p className="text-red-500 text-[13px] mt-1">{error}</p>}
    </div>
  )
}
