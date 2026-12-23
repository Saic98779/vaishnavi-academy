import { useState } from 'react'
import { motion } from 'framer-motion'
import { CalendarDays } from 'lucide-react'
import EnquiryModal from './EnquiryModal'
import { CONTACT, EXPERIENCE } from '../content/siteContent'

/* ─── Orbital visualization data ─────────────────────── */
// Inner ring: exam types with associated country flags
const INNER_ITEMS = [
  { label: 'NAATI CCL', flag: '🇦🇺', color: '#F87171', bg: 'rgba(248,113,113,0.15)' },
  { label: 'IELTS',     flag: '🇬🇧', color: '#A78BFA', bg: 'rgba(167,139,250,0.15)' },
  { label: 'PTE',       flag: '🌐',  color: '#FB923C', bg: 'rgba(251,146,60,0.15)'  },
  { label: 'Spoken',    flag: '🇮🇳', color: '#34D399', bg: 'rgba(52,211,153,0.15)'  },
]

// Outer ring: countries/students
const OUTER_ITEMS = [
  { flag: '🇦🇺', name: 'Australia', color: '#34D399' },
  { flag: '🇬🇧', name: 'UK',        color: '#A78BFA' },
  { flag: '🇨🇦', name: 'Canada',    color: '#60A5FA' },
  { flag: '🌐',  name: 'Global',    color: '#FB923C' },
]

/* ─── Orbital Map ─────────────────────────────────────── */
function OrbitalMap() {
  const INNER_R   = 100
  const OUTER_R   = 170
  const INNER_DUR = 24
  const OUTER_DUR = 40

  /*
   * Correct orbit technique:
   *   1. PIVOT div  — zero-size, sits at center (left:50% top:50%), transforms-origin:0 0,
   *                   rotates CW/CCW → carries the offset child around the center
   *   2. OFFSET div — positioned at (radius, 0) from pivot, NO rotation here
   *   3. CENTER div — translate(-50%,-50%) to visually center the badge on the orbit circle
   *   4. CONTENT    — counter-rotates around its own center to stay upright
   */
  function OrbitItem({
    items,
    radius,
    duration,
    direction,
  }: {
    items: typeof INNER_ITEMS | typeof OUTER_ITEMS
    radius: number
    duration: number
    direction: 'cw' | 'ccw'
  }) {
    const fwd  = direction === 'cw'  ? 'va-cw'  : 'va-ccw'
    const back = direction === 'cw'  ? 'va-ccw' : 'va-cw'

    return (
      <>
        {items.map((item, i) => {
          const pct   = i / items.length
          const delay = -(pct * duration)
          const isInner = 'label' in item

          return (
            <div
              key={isInner ? (item as typeof INNER_ITEMS[0]).label : (item as typeof OUTER_ITEMS[0]).name}
              style={{
                position: 'absolute',
                left: '50%', top: '50%',
                width: 0, height: 0,
                transformOrigin: '0 0',
                animation: `${fwd} ${duration}s linear infinite`,
                animationDelay: `${delay}s`,
              }}
            >
              {/* offset — just positions badge at radius, no transform */}
              <div style={{ position: 'absolute', left: radius, top: 0 }}>
                {/* centering — static translate only */}
                <div style={{ transform: 'translate(-50%,-50%)' }}>
                  {/* content — counter-rotates around own center to stay upright */}
                  <div
                    style={{
                      animation: `${back} ${duration}s linear infinite`,
                      animationDelay: `${delay}s`,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: 4,
                    }}
                  >
                    {isInner ? (() => {
                      const it = item as typeof INNER_ITEMS[0]
                      return (
                        <>
                          <div style={{
                            width: 42, height: 42, borderRadius: '50%',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontSize: 22,
                            background: `${it.color}20`,
                            border: `2px solid ${it.color}`,
                            boxShadow: `0 0 18px ${it.color}55`,
                          }}>
                            {it.flag}
                          </div>
                          <div style={{
                            fontSize: 10, fontWeight: 700, whiteSpace: 'nowrap',
                            padding: '2px 8px', borderRadius: 999,
                            background: it.bg,
                            border: `1px solid ${it.color}55`,
                            color: it.color,
                          }}>
                            {it.label}
                          </div>
                        </>
                      )
                    })() : (() => {
                      const it = item as typeof OUTER_ITEMS[0]
                      return (
                        <>
                          <div style={{
                            width: 46, height: 46, borderRadius: '50%',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontSize: 24,
                            background: `${it.color}18`,
                            border: `2px solid ${it.color}`,
                            boxShadow: `0 0 22px ${it.color}55`,
                          }}>
                            {it.flag}
                          </div>
                          <span style={{
                            fontSize: 10, fontWeight: 600, whiteSpace: 'nowrap',
                            color: 'rgba(255,255,255,0.65)',
                          }}>
                            {it.name}
                          </span>
                        </>
                      )
                    })()}
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </>
    )
  }

  return (
    <>
      <style>{`
        @keyframes va-cw  { from{transform:rotate(0deg)}   to{transform:rotate(360deg)}  }
        @keyframes va-ccw { from{transform:rotate(0deg)}   to{transform:rotate(-360deg)} }
        @keyframes va-pulse { 0%,100%{opacity:.4;transform:scale(1)} 50%{opacity:0;transform:scale(1.12)} }
      `}</style>

      <div
        className="relative flex items-center justify-center w-full h-full select-none"
        aria-hidden="true"
      >
        {/* Background */}
        <svg className="absolute inset-0 w-full h-full">
          <defs>
            <pattern id="odots2" width="22" height="22" patternUnits="userSpaceOnUse">
              <circle cx="11" cy="11" r="0.8" fill="rgba(255,255,255,0.06)" />
            </pattern>
            <radialGradient id="oglow2" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#7A1022" stopOpacity="0.2" />
              <stop offset="100%" stopColor="transparent" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="100%" height="100%" fill="url(#odots2)" />
          <rect width="100%" height="100%" fill="url(#oglow2)" />
        </svg>

        {/* Orbit guide rings */}
        {[INNER_R * 2, OUTER_R * 2].map((d, ri) => (
          <div key={d} style={{
            position: 'absolute',
            width: d, height: d,
            borderRadius: '50%',
            border: `1px dashed rgba(255,255,255,${ri === 0 ? 0.1 : 0.07})`,
          }} />
        ))}

        {/* Inner ring: exams (clockwise) */}
        <OrbitItem items={INNER_ITEMS} radius={INNER_R} duration={INNER_DUR} direction="cw" />

        {/* Outer ring: countries (counter-clockwise) */}
        <OrbitItem items={OUTER_ITEMS} radius={OUTER_R} duration={OUTER_DUR} direction="ccw" />

        {/* Centre: India badge */}
        <div style={{ position: 'relative', zIndex: 20, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          {[66, 88, 112].map((size, ri) => (
            <div key={ri} style={{
              position: 'absolute',
              width: size, height: size,
              top: '50%', left: '50%',
              marginTop: -(size / 2), marginLeft: -(size / 2),
              borderRadius: '50%',
              border: '1.5px solid rgba(122,16,34,0.7)',
              animation: 'va-pulse 2.8s ease-out infinite',
              animationDelay: `${ri * 0.7}s`,
            }} />
          ))}
          <div style={{
            width: 58, height: 58, borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 28,
            background: 'linear-gradient(135deg,#9B1223,#5A0912)',
            boxShadow: '0 0 40px rgba(122,16,34,0.75), 0 0 80px rgba(122,16,34,0.3)',
            position: 'relative', zIndex: 10,
          }}>🇮🇳</div>
          <div style={{
            marginTop: 10, background: 'white', borderRadius: 8,
            padding: '3px 10px', fontSize: 11, fontWeight: 700,
            color: '#1B1B1F', whiteSpace: 'nowrap',
            boxShadow: '0 2px 12px rgba(0,0,0,0.4)',
            position: 'relative', zIndex: 10,
          }}>Teacher · India</div>
        </div>

        <p style={{
          position: 'absolute', bottom: 12, left: 0, right: 0, textAlign: 'center',
          fontSize: 9, fontWeight: 600, letterSpacing: '0.16em',
          textTransform: 'uppercase', color: 'rgba(255,255,255,0.18)',
        }}>
          One teacher · 4 countries · 5 exams
        </p>
      </div>
    </>
  )
}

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
        {/* ── Main hero grid ───────────────────────── */}
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-[55%_45%] lg:min-h-[calc(100vh-76px-172px)] lg:max-h-[640px]">

            {/* ── Left: copy + CTAs ───────────────── */}
            <div className="flex flex-col justify-center pr-0 lg:pr-14 py-16 lg:py-12">

              {/* Live badge */}
              <motion.div
                className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[13px] font-medium mb-8 w-fit"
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

              {/* Headline */}
              <h1
                className="font-heading font-bold leading-[1.04] mb-6"
                style={{ fontSize: 'clamp(38px, 5.5vw, 70px)', letterSpacing: '-0.025em' }}
              >
                <motion.span
                  className="block text-white"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  Your NAATI,
                </motion.span>
                <motion.span
                  className="block text-white"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.08 }}
                >
                  IELTS or PTE teacher,
                </motion.span>
                <motion.span
                  className="block"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.16 }}
                  style={{ color: '#F87171' }}
                >
                  live on Google Meet.
                </motion.span>
              </h1>

              {/* Supporting text */}
              <motion.p
                className="text-[18px] sm:text-[19px] leading-relaxed mb-8 max-w-[480px]"
                style={{ color: 'rgba(255,255,255,0.6)' }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.24 }}
              >
                One-to-one and group classes with M. Swarnalata Brundavani —{' '}
                <strong className="text-white font-semibold">{EXPERIENCE.spokenHindi} years</strong> teaching Spoken Hindi,{' '}
                <strong className="text-white font-semibold">{EXPERIENCE.naatiHindi} years</strong> NAATI Hindi.
              </motion.p>

              {/* CTAs */}
              <motion.div
                className="flex flex-wrap gap-3 mb-9"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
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
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-[12px] text-[16px] font-semibold transition-all"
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

            {/* ── Right: orbital map ───────────────── */}
            <div
              className="relative my-8 lg:my-0"
              style={{ minHeight: 420 }}
            >
              <OrbitalMap />
            </div>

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
