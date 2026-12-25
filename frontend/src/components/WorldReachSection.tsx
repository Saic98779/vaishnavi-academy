/* ─── WorldReachSection ───────────────────────────────────
   "Our tutors in India, your classroom anywhere"
   Flat world map with arc connections from India to key
   student countries.
──────────────────────────────────────────────────────────── */

/* SVG viewBox: 0 0 1000 500
   Approximate Mercator positions for dot-centres:
   India    640 300
   Canada   185 185
   USA      175 295
   UK       460 162
   Australia 850 408                                        */

const ARCS: { id: string; x2: number; y2: number; label: string; courses: string }[] = [
  { id: 'ca', x2: 185, y2: 185, label: 'Canada',    courses: 'CELPIP · NAATI' },
  { id: 'us', x2: 175, y2: 295, label: 'USA',       courses: 'IELTS · NAATI' },
  { id: 'uk', x2: 460, y2: 162, label: 'UK',        courses: 'IELTS · PTE' },
  { id: 'au', x2: 850, y2: 408, label: 'Australia', courses: 'NAATI · IELTS' },
]

const INDIA = { x: 640, y: 300 }

/* Cubic bezier control point: arc bends upward toward the
   midpoint, pulled 160px above the straight-line midpoint  */
function arcPath(x2: number, y2: number) {
  const mx = (INDIA.x + x2) / 2
  const my = (INDIA.y + y2) / 2 - 130
  return `M ${INDIA.x} ${INDIA.y} Q ${mx} ${my} ${x2} ${y2}`
}

const COURSES_STRIP = [
  { label: 'NAATI Hindi',  script: 'हिन्दी' },
  { label: 'NAATI Telugu', script: 'తెలుగు' },
  { label: 'PTE',          script: null },
  { label: 'IELTS',        script: null },
  { label: 'CELPIP',       script: null },
  { label: 'Spoken Hindi', script: 'हिन्दी' },
]

export default function WorldReachSection() {
  return (
    <section aria-label="Global reach" style={{ background: '#DCF0F5' }}>
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 pt-14 pb-0">

        {/* Heading */}
        <div className="text-center mb-8">
          <h2
            className="font-heading font-bold text-[#0F172A] mb-2"
            style={{ fontSize: 'clamp(24px, 3.5vw, 40px)', letterSpacing: '-0.02em' }}
          >
            Our tutors in India, your classroom anywhere
          </h2>
          <p className="text-[15px] text-[#4B6E7A]">
            Online coaching for NAATI, PTE, IELTS, CELPIP and Spoken Hindi
          </p>
        </div>

        {/* Map */}
        <div className="relative overflow-hidden rounded-t-[20px]" style={{ background: '#C8E6EF' }}>
          <svg
            viewBox="0 0 1000 500"
            className="w-full"
            style={{ display: 'block', maxHeight: 440 }}
            aria-hidden="true"
          >
            {/* ── Continent dot-fill patterns ── */}
            <defs>
              <pattern id="dots" x="0" y="0" width="6" height="6" patternUnits="userSpaceOnUse">
                <circle cx="1.5" cy="1.5" r="1" fill="#6BAFC4" />
              </pattern>

              {/* Clip paths: rough continent outlines */}
              {/* North America */}
              <clipPath id="clip-na">
                <polygon points="80,120 310,120 320,180 300,320 220,350 160,310 90,250 70,180" />
              </clipPath>
              {/* South America */}
              <clipPath id="clip-sa">
                <polygon points="200,350 300,340 320,420 290,490 230,490 190,440 185,390" />
              </clipPath>
              {/* Europe */}
              <clipPath id="clip-eu">
                <polygon points="410,100 530,100 545,180 510,220 440,215 400,170" />
              </clipPath>
              {/* Africa */}
              <clipPath id="clip-af">
                <polygon points="430,220 560,210 575,330 540,430 480,445 430,390 410,300" />
              </clipPath>
              {/* Asia */}
              <clipPath id="clip-as">
                <polygon points="550,90 870,80 900,180 880,310 790,350 680,340 600,300 560,220 545,150" />
              </clipPath>
              {/* Australia */}
              <clipPath id="clip-au">
                <polygon points="790,355 920,355 940,445 880,480 810,470 780,420" />
              </clipPath>
            </defs>

            {/* Continent fills */}
            {[
              'clip-na', 'clip-sa', 'clip-eu',
              'clip-af', 'clip-as', 'clip-au',
            ].map((id) => (
              <rect
                key={id}
                x="0" y="0" width="1000" height="500"
                fill="url(#dots)"
                clipPath={`url(#${id})`}
              />
            ))}

            {/* ── Arcs from India ── */}
            {ARCS.map((a) => (
              <path
                key={a.id}
                d={arcPath(a.x2, a.y2)}
                fill="none"
                stroke="#E8650A"
                strokeWidth="2"
                strokeDasharray="6 4"
                opacity="0.85"
              />
            ))}

            {/* ── Destination circles + labels ── */}
            {ARCS.map((a) => (
              <g key={a.id}>
                {/* Outer ring */}
                <circle cx={a.x2} cy={a.y2} r="18" fill="white" opacity="0.9" />
                <circle cx={a.x2} cy={a.y2} r="12" fill="#0F172A" />
                {/* White dot centre */}
                <circle cx={a.x2} cy={a.y2} r="4" fill="white" />

                {/* Label card — positioned to avoid map edge */}
                <g transform={`translate(${a.x2 + (a.x2 > 500 ? -120 : 24)}, ${a.y2 - 22})`}>
                  <rect x="0" y="0" width="104" height="44" rx="8" fill="white" opacity="0.95" />
                  <text x="8" y="16" fontSize="11" fontWeight="700" fill="#0F172A">{a.label}</text>
                  <text x="8" y="32" fontSize="10" fill="#4B6E7A">{a.courses}</text>
                </g>
              </g>
            ))}

            {/* ── India origin ── */}
            <circle cx={INDIA.x} cy={INDIA.y} r="22" fill="#E8650A" opacity="0.18" />
            <circle cx={INDIA.x} cy={INDIA.y} r="14" fill="#E8650A" />
            {/* Headset icon placeholder — simple "person" dot */}
            <circle cx={INDIA.x} cy={INDIA.y} r="5" fill="white" />

            {/* India pill label */}
            <g transform={`translate(${INDIA.x - 32}, ${INDIA.y + 26})`}>
              <rect x="0" y="0" width="64" height="22" rx="11" fill="#0F172A" />
              <text x="32" y="15" fontSize="10" fontWeight="600" fill="white" textAnchor="middle">India 🇮🇳</text>
            </g>
          </svg>
        </div>
      </div>

      {/* ── Dark course strip ── */}
      <div style={{ background: '#14213D' }}>
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 py-5">
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-3">
            {COURSES_STRIP.map(({ label, script }) => (
              <div key={label} className="flex items-center gap-2">
                {script && (
                  <span className="text-[15px] text-[#D9A62E] font-semibold leading-none">
                    {script}
                  </span>
                )}
                <span className="text-[14px] font-medium text-white/80">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
