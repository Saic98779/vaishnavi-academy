import { useEffect, useRef, useState } from 'react'
import { EXPERIENCE } from '../content/siteContent'

const MAX = EXPERIENCE.spokenHindi

const BARS = [
  { key: 'sh' as const, label: 'Spoken Hindi',              target: EXPERIENCE.spokenHindi,  pct: 100,                                      suffix: '' },
  { key: 'nh' as const, label: 'NAATI CCL Hindi',           target: EXPERIENCE.naatiHindi,   pct: (EXPERIENCE.naatiHindi  / MAX) * 100,     suffix: '' },
  { key: 'nt' as const, label: 'NAATI CCL Telugu',          target: EXPERIENCE.naatiTelugu,  pct: (EXPERIENCE.naatiTelugu / MAX) * 100,     suffix: '+' },
  { key: 'et' as const, label: 'IELTS · PTE · CELPIP',     target: EXPERIENCE.ielts,        pct: (EXPERIENCE.ielts       / MAX) * 100,     suffix: '+' },
]

function formatYears(n: number) {
  if (n % 1 >= 0.4 && n % 1 <= 0.6) return `${Math.floor(n)}½`
  return `${Math.round(n)}`
}

export default function StatsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)
  const [counts,  setCounts]  = useState({ sh: 0, nh: 0, nt: 0, et: 0 })

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect() } },
      { threshold: 0.2 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!visible) return
    const duration = 1200
    const start    = Date.now()
    const targets  = { sh: EXPERIENCE.spokenHindi, nh: EXPERIENCE.naatiHindi, nt: EXPERIENCE.naatiTelugu, et: EXPERIENCE.ielts }

    const tick = () => {
      const elapsed  = Date.now() - start
      const progress = Math.min(elapsed / duration, 1)
      const eased    = 1 - Math.pow(1 - progress, 3)

      setCounts({
        sh: Math.round(eased * targets.sh * 10) / 10,
        nh: Math.round(eased * targets.nh * 10) / 10,
        nt: Math.round(eased * targets.nt * 10) / 10,
        et: Math.round(eased * targets.et * 10) / 10,
      })

      if (progress < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [visible])

  return (
    <section
      ref={sectionRef}
      className="py-16 lg:py-[112px]"
      style={{ background: '#0F172A' }}
      aria-label="Teaching experience"
    >
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-[1fr_2fr] gap-14 items-start">

          {/* Left: heading */}
          <div>
            <h2
              className="font-heading font-bold text-white mb-4"
              style={{ fontSize: 'clamp(28px, 3.5vw, 44px)', letterSpacing: '-0.02em' }}
            >
              Years of expertise
            </h2>
            <p className="text-[16px] leading-relaxed" style={{ color: 'rgba(255,255,255,0.55)' }}>
              Years dedicated to each subject. These periods may overlap — the totals should not be added together.
            </p>
          </div>

          {/* Right: animated bars */}
          <div className="space-y-8" role="list" aria-label="Experience in years">
            {BARS.map(({ key, label, target, pct, suffix }) => (
              <div key={label} role="listitem">
                <div className="flex items-baseline justify-between mb-2.5">
                  <span className="font-heading font-semibold text-[18px] text-white">{label}</span>
                  <span
                    className="font-heading font-bold tabular-nums"
                    style={{ fontSize: 'clamp(28px, 3vw, 40px)', color: '#0D9488' }}
                    aria-label={`${target}${suffix} years`}
                  >
                    {formatYears(counts[key])}{suffix}{' '}
                    <span className="text-[16px] font-medium" style={{ color: 'rgba(255,255,255,0.4)' }}>yrs</span>
                  </span>
                </div>
                <div
                  className="w-full rounded-full overflow-hidden"
                  style={{ height: 8, background: 'rgba(255,255,255,0.08)' }}
                  role="progressbar"
                  aria-valuenow={target}
                  aria-valuemin={0}
                  aria-valuemax={MAX}
                >
                  <div
                    className="exp-bar"
                    style={{ width: visible ? `${pct}%` : '0%' }}
                  />
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
