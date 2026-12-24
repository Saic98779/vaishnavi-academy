import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { CalendarDays } from 'lucide-react'
import EnquiryModal from './EnquiryModal'
import { CONTACT, EXPERIENCE, BRAND_TAGLINE } from '../content/siteContent'

/* ─── World connection data ───────────────────────────── */
// Geographic positions in SVG viewBox "0 0 100 100"
// x = (lon + 180) / 360 * 100,  y = (90 − lat) / 180 * 100
const INDIA = { x: 72, y: 40 }

const COUNTRIES = [
  {
    name: 'United Kingdom', exam: 'IELTS', flag: '🇬🇧',
    x: 50, y: 20,
    qx: 61, qy: 3,          // arc curves north over Russia
    color: '#818CF8',
    particleDur: 2.8,
  },
  {
    name: 'PTE Global', exam: 'PTE Academic', flag: '🌐',
    x: 90, y: 18,
    qx: 84, qy: 6,           // arc sweeps north-east (Pacific)
    color: '#FB923C',
    particleDur: 3.1,
  },
  {
    name: 'Canada', exam: 'CELPIP', flag: '🇨🇦',
    x: 21, y: 22,
    qx: 44, qy: 2,           // long polar arc
    color: '#60A5FA',
    particleDur: 3.5,
  },
  {
    name: 'Australia', exam: 'NAATI CCL', flag: '🇦🇺',
    x: 87, y: 68,
    qx: 82, qy: 56,          // short south arc
    color: '#34D399',
    particleDur: 3.0,
  },
]

// Simplified continent outlines in viewBox "0 0 100 100"
const CONTINENT_PATHS = [
  "M 2,18 L 28,10 L 36,24 L 29,38 L 24,44 L 17,32 L 11,18 Z",   // North America
  "M 32,8 L 42,6 L 46,12 L 42,16 L 36,16 L 32,10 Z",             // Greenland
  "M 24,44 L 30,44 L 41,56 L 39,66 L 30,84 L 27,72 L 24,52 Z",  // South America
  "M 46,28 L 48,15 L 59,10 L 62,26 L 54,30 L 46,28 Z",           // Europe
  "M 45,28 L 62,27 L 65,54 L 55,74 L 45,72 L 42,52 L 44,36 Z",  // Africa
  "M 58,30 L 70,28 L 68,46 L 61,46 L 56,38 Z",                   // Arabia
  "M 58,10 L 99,8 L 100,22 L 92,30 L 80,36 L 70,32 L 60,22 Z",  // Russia + N Asia
  "M 76,36 L 87,36 L 85,50 L 79,52 L 75,46 Z",                   // SE Asia
  "M 76,60 L 93,58 L 100,66 L 96,78 L 85,84 L 76,78 L 74,68 Z", // Australia
  "M 88,26 L 92,24 L 93,29 L 89,31 L 87,28 Z",                   // Japan
]

// Deterministic starfield
const STARS = Array.from({ length: 32 }, (_, i) => ({
  x: parseFloat(((i * 37 + 11) % 97 + 1).toFixed(1)),
  y: parseFloat(((i * 53 + 7) % 95 + 1).toFixed(1)),
  r: [0.45, 0.65, 0.35, 0.8, 0.5][i % 5],
  opacity: 0.05 + (i % 7) * 0.04,
  dur: 2.5 + (i % 5) * 0.7,
  delay: (i % 7) * 0.4,
}))

/* ─── Connection Map ──────────────────────────────────── */
function ConnectionMap() {
  const [arcCount, setArcCount] = useState(0)   // how many arcs are drawn
  const [showBadges, setShowBadges] = useState(false)

  useEffect(() => {
    const timers = [
      setTimeout(() => setArcCount(1), 350),
      setTimeout(() => setArcCount(2), 850),
      setTimeout(() => setArcCount(3), 1350),
      setTimeout(() => setArcCount(4), 1850),
      setTimeout(() => setShowBadges(true), 2600),
    ]
    return () => timers.forEach(clearTimeout)
  }, [])

  return (
    <>
      <style>{`
        @keyframes va-twinkle {
          0%,100% { opacity: var(--star-op); }
          50%      { opacity: calc(var(--star-op) * 0.25); }
        }
        @keyframes va-ring-pulse {
          0%,100% { opacity: 0.45; transform: scale(1);    }
          50%      { opacity: 0;    transform: scale(1.14); }
        }
        @keyframes va-badge-pop {
          from { opacity: 0; transform: translate(-50%,-50%) scale(0.55); }
          to   { opacity: 1; transform: translate(-50%,-50%) scale(1);    }
        }
        @keyframes va-india-pop {
          from { opacity: 0; transform: scale(0.4); }
          to   { opacity: 1; transform: scale(1);   }
        }
        @keyframes va-dot-float {
          0%,100% { transform: translateY(0px);   }
          50%      { transform: translateY(-6px);  }
        }
      `}</style>

      <div className="relative w-full h-full select-none overflow-hidden" aria-hidden="true">

        {/* ── SVG: stars · glows · arcs · particles ── */}
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <defs>
            {/* Per-arc gradient: maroon → country colour */}
            {COUNTRIES.map((c, i) => (
              <linearGradient
                key={i}
                id={`ag${i}`}
                x1={INDIA.x} y1={INDIA.y}
                x2={c.x}     y2={c.y}
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%"   stopColor="#9B1223" stopOpacity="0.9" />
                <stop offset="100%" stopColor={c.color}  stopOpacity="0.9" />
              </linearGradient>
            ))}

            {/* Soft glow filter for arcs */}
            <filter id="arcBloom" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="0.55" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            {/* Dot-grid pattern */}
            <pattern id="dots" width="8" height="8" patternUnits="userSpaceOnUse">
              <circle cx="4" cy="4" r="0.35" fill="rgba(255,255,255,0.055)" />
            </pattern>
          </defs>

          {/* Background dot grid */}
          <rect width="100" height="100" fill="url(#dots)" />

          {/* ── Continent fills ──────────────────────── */}
          {CONTINENT_PATHS.map((d, i) => (
            <path
              key={i}
              d={d}
              fill="rgba(100,140,210,0.14)"
              stroke="rgba(130,170,240,0.22)"
              strokeWidth="0.3"
            />
          ))}
          {/* India highlighted in maroon */}
          <path
            d="M 68,30 L 76,30 L 78,46 L 72,52 L 68,44 Z"
            fill="rgba(155,18,35,0.22)"
            stroke="rgba(200,60,80,0.4)"
            strokeWidth="0.3"
          />

          {/* Deep maroon radial glow at India */}
          <radialGradient id="indiaAura" cx="50%" cy="50%" r="50%">
            <stop offset="0%"   stopColor="#7A1022" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#7A1022" stopOpacity="0"    />
          </radialGradient>
          <ellipse cx={INDIA.x} cy={INDIA.y} rx="22" ry="18" fill="url(#indiaAura)" />

          {/* Per-country soft glow halos */}
          {COUNTRIES.map((c, i) => (
            <ellipse
              key={i}
              cx={c.x} cy={c.y}
              rx="11" ry="9"
              fill={c.color}
              opacity="0.08"
            />
          ))}

          {/* Stars */}
          {STARS.map((s, i) => (
            <circle
              key={i}
              cx={s.x} cy={s.y}
              r={s.r}
              fill="white"
              style={{
                '--star-op': s.opacity,
                animation: `va-twinkle ${s.dur}s ease-in-out ${s.delay}s infinite`,
              } as React.CSSProperties}
            />
          ))}

          {/* ── Arcs + particles ─────────────────── */}
          {COUNTRIES.map((c, i) => {
            if (arcCount <= i) return null
            const path = `M ${INDIA.x} ${INDIA.y} Q ${c.qx} ${c.qy} ${c.x} ${c.y}`
            return (
              <g key={c.name} filter="url(#arcBloom)">
                {/* Wide soft glow arc */}
                <motion.path
                  d={path}
                  stroke={c.color}
                  strokeWidth="1.2"
                  fill="none"
                  strokeLinecap="round"
                  strokeOpacity="0.18"
                  strokeDasharray="220"
                  initial={{ strokeDashoffset: 220 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ duration: 1.1, ease: [0.4, 0, 0.2, 1] }}
                />
                {/* Gradient main arc */}
                <motion.path
                  d={path}
                  stroke={`url(#ag${i})`}
                  strokeWidth="0.45"
                  fill="none"
                  strokeLinecap="round"
                  strokeDasharray="220"
                  initial={{ strokeDashoffset: 220 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ duration: 1.1, ease: [0.4, 0, 0.2, 1] }}
                />

                {/* Traveling particle stream — 3 dots per arc */}
                {showBadges && (
                  <>
                    {/* Leading bright dot */}
                    <circle r="1.05" fill={c.color} opacity="0.95">
                      <animateMotion path={path} dur={`${c.particleDur}s`}
                        repeatCount="indefinite" begin="0s"
                        calcMode="spline" keySplines="0.4 0 0.6 1" keyTimes="0;1" />
                    </circle>
                    {/* Mid dot */}
                    <circle r="0.7" fill={c.color} opacity="0.6">
                      <animateMotion path={path} dur={`${c.particleDur}s`}
                        repeatCount="indefinite" begin={`${c.particleDur * 0.33}s`}
                        calcMode="spline" keySplines="0.4 0 0.6 1" keyTimes="0;1" />
                    </circle>
                    {/* Tail dot */}
                    <circle r="0.42" fill={c.color} opacity="0.35">
                      <animateMotion path={path} dur={`${c.particleDur}s`}
                        repeatCount="indefinite" begin={`${c.particleDur * 0.66}s`}
                        calcMode="spline" keySplines="0.4 0 0.6 1" keyTimes="0;1" />
                    </circle>
                  </>
                )}
              </g>
            )
          })}
        </svg>

        {/* ── India badge (HTML — no SVG distortion on rings) ── */}
        <div
          style={{
            position: 'absolute',
            left: `${INDIA.x}%`, top: `${INDIA.y}%`,
            transform: 'translate(-50%,-50%)',
            zIndex: 20,
            display: 'flex', flexDirection: 'column', alignItems: 'center',
          }}
        >
          {/* Pulsing rings */}
          {[64, 86, 112].map((size, ri) => (
            <div key={ri} style={{
              position: 'absolute',
              width: size, height: size,
              top: '50%', left: '50%',
              marginTop: -(size / 2), marginLeft: -(size / 2),
              borderRadius: '50%',
              border: '1.5px solid rgba(155,18,35,0.65)',
              animation: 'va-ring-pulse 2.8s ease-out infinite',
              animationDelay: `${ri * 0.75}s`,
            }} />
          ))}
          {/* Core */}
          <div style={{
            width: 58, height: 58, borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 28,
            background: 'linear-gradient(135deg,#9B1223 0%,#5A0912 100%)',
            boxShadow: '0 0 0 3px rgba(155,18,35,0.3), 0 0 40px rgba(122,16,34,0.8), 0 0 80px rgba(122,16,34,0.35)',
            position: 'relative', zIndex: 10,
            animation: 'va-india-pop 0.6s cubic-bezier(0.34,1.56,0.64,1) 0.2s both',
          }}>🇮🇳</div>
          {/* Label */}
          <div style={{
            marginTop: 10, zIndex: 10, position: 'relative',
            background: 'rgba(255,255,255,0.95)',
            backdropFilter: 'blur(8px)',
            borderRadius: 8, padding: '3px 12px',
            fontSize: 11, fontWeight: 700, color: '#1B1B1F',
            whiteSpace: 'nowrap',
            boxShadow: '0 2px 16px rgba(0,0,0,0.5)',
            animation: 'va-india-pop 0.5s cubic-bezier(0.34,1.56,0.64,1) 0.5s both',
          }}>
            Vaishnavi Academy · India
          </div>
        </div>

        {/* ── Country badges ────────────────────────── */}
        {COUNTRIES.map((c, i) => (
          <div
            key={c.name}
            style={{
              position: 'absolute',
              left: `${c.x}%`, top: `${c.y}%`,
              transform: 'translate(-50%,-50%)',
              zIndex: 10,
              opacity: showBadges ? 1 : 0,
              animation: showBadges
                ? `va-badge-pop 0.55s cubic-bezier(0.34,1.56,0.64,1) ${i * 0.1}s both`
                : 'none',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5,
            }}
          >
            {/* Flag circle with glow */}
            <div style={{
              width: 46, height: 46, borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 23,
              background: `${c.color}1A`,
              border: `2px solid ${c.color}`,
              boxShadow: `0 0 0 4px ${c.color}18, 0 0 24px ${c.color}60`,
              animation: `va-dot-float ${3 + i * 0.4}s ease-in-out ${i * 0.5}s infinite`,
            }}>
              {c.flag}
            </div>
            {/* Glass label card */}
            <div style={{
              background: 'rgba(5,10,24,0.82)',
              backdropFilter: 'blur(12px)',
              border: `1px solid ${c.color}35`,
              borderRadius: 9,
              padding: '4px 10px',
              textAlign: 'center',
              boxShadow: `0 4px 20px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.06)`,
            }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: 'white', whiteSpace: 'nowrap', lineHeight: 1.3 }}>
                {c.name}
              </div>
              <div style={{
                fontSize: 9, fontWeight: 700, whiteSpace: 'nowrap',
                color: c.color, textTransform: 'uppercase', letterSpacing: '0.08em',
                lineHeight: 1.4,
              }}>
                {c.exam}
              </div>
            </div>
          </div>
        ))}

        {/* Caption */}
        <p style={{
          position: 'absolute', bottom: 10, left: 0, right: 0,
          textAlign: 'center', fontSize: 9, fontWeight: 600,
          letterSpacing: '0.16em', textTransform: 'uppercase',
          color: 'rgba(255,255,255,0.15)',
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
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-[55%_45%] lg:min-h-[calc(100vh-76px)]">

            {/* ── Left: copy + CTAs ───────────────── */}
            <div className="flex flex-col justify-center pr-0 lg:pr-14 py-16 lg:py-12">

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
                style={{ fontSize: 'clamp(38px, 5.5vw, 70px)', letterSpacing: '-0.025em' }}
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
                className="text-[18px] sm:text-[19px] leading-relaxed mb-6 max-w-[480px]"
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
                  { label: 'NAATI Hindi',  years: `${EXPERIENCE.naatiHindi} yrs` },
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

            {/* ── Right: world connection map ──────── */}
            <div className="relative my-8 lg:my-0" style={{ minHeight: 420 }}>
              <ConnectionMap />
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
