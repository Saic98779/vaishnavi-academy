import { useState } from 'react'
import { motion } from 'framer-motion'
import { CalendarDays } from 'lucide-react'
import { BRAND_TAGLINE, CONTACT, EXPERIENCE } from '../content/siteContent'
import EnquiryModal from './EnquiryModal'
import tutorGlobe from '../../Images/tutor-globe.svg'

/* ─── WhatsApp icon ───────────────────────────────────── */
const WA_ICON = (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
)

/* ─── Main component ──────────────────────────────────── */
export default function HeroSection() {
  const [enquiryOpen, setEnquiryOpen] = useState(false)

  return (
    <>
      <section
        aria-label="Hero"
        style={{ background: '#0F172A', paddingTop: 76 }}
      >
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-[52%_48%] lg:min-h-[calc(100vh-76px)] gap-4">

            {/* ── Left: copy + CTAs ───────────────── */}
            <div className="flex flex-col justify-center py-16 lg:py-12">

              {/* Live badge */}
              <motion.div
                className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[13px] font-medium mb-4 w-fit"
                style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.7)' }}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
              >
                <span className="relative flex h-2 w-2 flex-shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#25D366]" />
                </span>
                Live classes · Google Meet
              </motion.div>

              {/* Tagline */}
              <motion.p
                className="text-[13px] font-semibold uppercase tracking-widest mb-8"
                style={{ color: '#D9A62E', letterSpacing: '0.12em' }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.35, delay: 0.05 }}
              >
                {BRAND_TAGLINE}
              </motion.p>

              {/* Headline */}
              <h1
                className="font-heading font-bold leading-[1.04] mb-6"
                style={{ fontSize: 'clamp(36px, 4.5vw, 64px)', letterSpacing: '-0.025em' }}
              >
                <motion.span className="block text-white"
                  initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}>
                  Speak confidently.
                </motion.span>
                <motion.span className="block text-white"
                  initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.08 }}>
                  Score with precision.
                </motion.span>
                <motion.span className="block" style={{ color: '#F87171' }}
                  initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.16 }}>
                  Expert coaching, live.
                </motion.span>
              </h1>

              {/* Supporting text */}
              <motion.p
                className="text-[17px] sm:text-[18px] leading-relaxed mb-6 max-w-[480px]"
                style={{ color: 'rgba(255,255,255,0.6)' }}
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.24 }}
              >
                M. Swarnalata Brundavani brings <strong className="text-white font-semibold">23 years of language expertise</strong> to your screen — personalised coaching for NAATI CCL, IELTS, PTE, CELPIP and Spoken Hindi, built around your goals.
              </motion.p>

              {/* Teaching experience pills */}
              <motion.div
                className="flex flex-wrap gap-2 mb-8"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.28 }}
              >
                {[
                  { label: 'Spoken Hindi', years: `${EXPERIENCE.spokenHindi} yrs` },
                  { label: 'NAATI Hindi',  years: `${EXPERIENCE.naatiHindi}+ yrs` },
                  { label: 'NAATI Telugu', years: `${EXPERIENCE.naatiTelugu}+ yrs` },
                  { label: 'IELTS · PTE · CELPIP', years: `${EXPERIENCE.ielts}+ yrs` },
                ].map(({ label, years }) => (
                  <div
                    key={label}
                    className="inline-flex items-center gap-2 rounded-[8px] px-3 py-1.5 text-[12px]"
                    style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)' }}
                  >
                    <span style={{ color: '#D9A62E', fontWeight: 700 }}>{years}</span>
                    <span style={{ color: 'rgba(255,255,255,0.5)' }}>{label}</span>
                  </div>
                ))}
              </motion.div>

              {/* CTAs */}
              <motion.div
                className="flex flex-wrap gap-3"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.3 }}
              >
                <button
                  onClick={() => setEnquiryOpen(true)}
                  className="btn-primary px-7 py-3.5 text-[16px] flex items-center gap-2"
                >
                  <CalendarDays size={16} />
                  Book a free demo
                </button>
                <a
                  href={`${CONTACT.whatsappUrl}?text=${encodeURIComponent("Hi, I'd like to know more about your classes.")}`}
                  target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-[12px] text-[16px] font-semibold"
                  style={{
                    border: '1.5px solid rgba(255,255,255,0.2)',
                    color: 'rgba(255,255,255,0.85)',
                    background: 'rgba(255,255,255,0.06)',
                  }}
                >
                  <span style={{ color: '#25D366' }}>{WA_ICON}</span>
                  WhatsApp
                </a>
              </motion.div>
            </div>

            {/* ── Right: tutor globe SVG ───────────── */}
            <motion.div
              className="flex items-center justify-center py-6 lg:py-8"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <motion.img
                src={tutorGlobe}
                alt="Our tutors in India, your classroom anywhere"
                className="w-full max-w-[340px] sm:max-w-[440px] lg:max-w-[540px] h-auto"
                draggable={false}
                animate={{ y: [0, -14, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              />
            </motion.div>

          </div>
        </div>
      </section>

      <EnquiryModal
        isOpen={enquiryOpen}
        onClose={() => setEnquiryOpen(false)}
      />
    </>
  )
}
