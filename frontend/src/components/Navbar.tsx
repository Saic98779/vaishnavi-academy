import { useState, useEffect, useRef } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, ChevronDown, ArrowRight } from 'lucide-react'
import EnquiryModal from './EnquiryModal'
import logoSrc from '../../Images/logo-icon.svg'

/* ─── Test Prep dropdown data ─────────────────────────── */
const TEST_PREP_LINKS = [
  {
    label: 'NAATI CCL Hindi',
    to: '/test-prep/naati-ccl-hindi',
    desc: 'Earn 5 PR points for Australian migration',
  },
  {
    label: 'NAATI CCL Telugu',
    to: '/test-prep/naati-ccl-telugu',
    desc: 'Expert coaching for all community dialogue categories',
  },
  {
    label: 'IELTS',
    to: '/test-prep/ielts',
    desc: 'All four bands — Listening, Reading, Writing, Speaking',
  },
  {
    label: 'PTE Academic',
    to: '/test-prep/pte',
    desc: 'Computer-based strategies and AI-scoring techniques',
  },
  {
    label: 'CELPIP',
    to: '/test-prep/celpip',
    desc: 'Canadian PR and citizenship English test preparation',
  },
  {
    label: 'Spoken Hindi',
    to: '/spoken-hindi',
    desc: 'Conversational Hindi from beginner to advanced',
  },
]

/* Split brand name into two lines */
const [BRAND_LINE1, BRAND_LINE2] = ['Vaishnavi', 'Language Academy']

export default function Navbar() {
  const [mobileOpen,  setMobileOpen]  = useState(false)
  const [dropOpen,    setDropOpen]    = useState(false)
  const [enquiryOpen, setEnquiryOpen] = useState(false)
  const dropRef  = useRef<HTMLDivElement>(null)
  const location = useLocation()

  /* Close everything on route change */
  useEffect(() => {
    setMobileOpen(false)
    setDropOpen(false)
  }, [location.pathname])

  /* Outside click closes dropdown */
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropRef.current && !dropRef.current.contains(e.target as Node))
        setDropOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  /* Scroll lock when mobile menu open */
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const isTestPrepActive =
    location.pathname.startsWith('/test-prep') ||
    location.pathname === '/spoken-hindi'

  /* Active link style with gold dot indicator */
  const linkCls = (active: boolean) =>
    `relative flex flex-col items-center text-[15px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A62E] rounded-sm ${
      active
        ? 'text-[#7A1022] font-semibold'
        : 'text-[#1B1B1F] hover:text-[#7A1022]'
    }`

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-[#E5E5EA]"
        style={{ height: 76 }}
      >
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 h-full flex items-center gap-8">

          {/* ── Logo ───────────────────────────── */}
          <Link
            to="/"
            className="flex items-center flex-shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A62E] rounded-sm"
          >
            <img src={logoSrc} alt="" aria-hidden="true" className="w-10 h-10 flex-shrink-0 mr-2.5" />
            <span
              className="font-heading font-bold text-[#7A1022] leading-[1.15] whitespace-nowrap"
              style={{ fontSize: 'clamp(14px,1.4vw,20px)' }}
            >
              {BRAND_LINE1}<br />{BRAND_LINE2}
            </span>

            {/* Divider — hidden below 360px */}
            <span
              className="hidden min-[360px]:inline-block flex-shrink-0 h-[40px] lg:h-[46px] ml-3 mr-3 lg:ml-[18px] lg:mr-[18px]"
              style={{ width: 2, background: '#F2B33D' }}
              aria-hidden="true"
            />

            {/* Tagline — hidden below 360px */}
            <span className="hidden min-[360px]:flex flex-col flex-shrink-0 whitespace-nowrap">
              <span
                className="font-semibold not-italic text-[16px] leading-[20px] lg:text-[19px] lg:leading-[23px]"
                style={{ fontFamily: "'Anek Latin', Inter, sans-serif", color: '#1E293B' }}
              >
                Speak well.
              </span>
              <span
                className="font-semibold not-italic text-[16px] leading-[20px] lg:text-[19px] lg:leading-[23px]"
                style={{ fontFamily: "'Anek Latin', Inter, sans-serif", color: '#965A00' }}
              >
                Score well.
              </span>
            </span>
          </Link>

          {/* ── Desktop nav (centred) ───────────── */}
          <nav
            className="hidden lg:flex items-center gap-4 xl:gap-6 flex-1 justify-center"
            aria-label="Main navigation"
          >
            {/* Home */}
            <NavLink to="/" end className={({ isActive }) => linkCls(isActive)}>
              {({ isActive }) => (
                <>
                  Home
                  {isActive && (
                    <span
                      className="absolute -bottom-[22px] w-1.5 h-1.5 rounded-full"
                      style={{ background: '#D9A62E' }}
                      aria-hidden="true"
                    />
                  )}
                </>
              )}
            </NavLink>

            {/* Test Prep dropdown */}
            <div ref={dropRef} className="relative">
              <button
                className={`${linkCls(isTestPrepActive)} flex-row gap-1`}
                onClick={() => setDropOpen((v) => !v)}
                aria-expanded={dropOpen}
                aria-haspopup="true"
              >
                <span className="flex items-center gap-1">
                  Test Prep
                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-200 ${dropOpen ? 'rotate-180' : ''}`}
                  />
                </span>
                {isTestPrepActive && (
                  <span
                    className="absolute -bottom-[22px] w-1.5 h-1.5 rounded-full"
                    style={{ background: '#D9A62E' }}
                    aria-hidden="true"
                  />
                )}
              </button>

              {dropOpen && (
                <div
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-80 bg-white rounded-[18px] border border-[#E5E5EA] py-2 z-50 overflow-hidden"
                  style={{ boxShadow: '0 12px 32px rgba(0,0,0,0.13)' }}
                >
                  {TEST_PREP_LINKS.map((l) => (
                    <Link
                      key={l.to}
                      to={l.to}
                      onClick={() => setDropOpen(false)}
                      className="flex flex-col px-4 py-3 hover:bg-[#F4F4F6] transition-colors group focus-visible:outline-none focus-visible:bg-[#F4F4F6]"
                    >
                      <span className="text-[14px] font-semibold text-[#1B1B1F] group-hover:text-[#7A1022] transition-colors">
                        {l.label}
                      </span>
                      <span className="text-[12px] text-[#55555F] mt-0.5">{l.desc}</span>
                    </Link>
                  ))}
                  {/* Free demo row */}
                  <div className="border-t border-[#E5E5EA] mt-1 mx-3" />
                  <button
                    onClick={() => { setDropOpen(false); setEnquiryOpen(true) }}
                    className="flex items-center justify-between w-full px-4 py-3 text-[13px] font-semibold text-[#7A1022] hover:bg-[#FDF2F4] transition-colors focus-visible:outline-none focus-visible:bg-[#FDF2F4]"
                  >
                    Not sure where to start? Book a free demo
                    <ArrowRight size={14} />
                  </button>
                </div>
              )}
            </div>

            {/* About Tutor */}
            <NavLink to="/about" className={({ isActive }) => linkCls(isActive)}>
              {({ isActive }) => (
                <>
                  About Tutor
                  {isActive && (
                    <span
                      className="absolute -bottom-[22px] w-1.5 h-1.5 rounded-full"
                      style={{ background: '#D9A62E' }}
                      aria-hidden="true"
                    />
                  )}
                </>
              )}
            </NavLink>

            {/* Contact */}
            <NavLink to="/contact" className={({ isActive }) => linkCls(isActive)}>
              {({ isActive }) => (
                <>
                  Contact
                  {isActive && (
                    <span
                      className="absolute -bottom-[22px] w-1.5 h-1.5 rounded-full"
                      style={{ background: '#D9A62E' }}
                      aria-hidden="true"
                    />
                  )}
                </>
              )}
            </NavLink>
          </nav>

          {/* ── CTA + hamburger ─────────────────── */}
          <div className="flex items-center gap-3 ml-auto lg:ml-0">
            <button
              onClick={() => setEnquiryOpen(true)}
              className="btn-primary hidden lg:inline-flex px-5 py-2.5 text-[14px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A62E]"
              data-demo-btn
            >
              Book a free demo
            </button>
            {/* Mobile: compact demo button */}
            <button
              onClick={() => setEnquiryOpen(true)}
              className="lg:hidden btn-primary px-3.5 py-2 text-[13px]"
            >
              Free demo
            </button>
            <button
              className="lg:hidden p-2 text-[#1B1B1F] hover:text-[#7A1022] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A62E] rounded-sm"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* ── Mobile full-screen menu ─────────────── */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-white flex flex-col overflow-y-auto lg:hidden"
          style={{ paddingTop: 76 }}
        >
          <nav className="flex flex-col px-4 py-4" aria-label="Mobile navigation">
            <MobileLink to="/" onClick={() => setMobileOpen(false)}>Home</MobileLink>

            <div className="text-[11px] font-semibold uppercase tracking-widest text-[#55555F] px-4 pt-6 pb-2">
              Test Prep
            </div>
            {TEST_PREP_LINKS.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setMobileOpen(false)}
                className="flex flex-col px-4 py-3.5 rounded-[14px] hover:bg-[#F4F4F6] transition-colors focus-visible:outline-none focus-visible:bg-[#F4F4F6]"
              >
                <span className="text-[16px] font-semibold text-[#1B1B1F]">{l.label}</span>
                <span className="text-[13px] text-[#55555F] mt-0.5">{l.desc}</span>
              </Link>
            ))}

            <div className="border-t border-[#E5E5EA] my-3 mx-4" />
            <MobileLink to="/about"   onClick={() => setMobileOpen(false)}>About Tutor</MobileLink>
            <MobileLink to="/contact" onClick={() => setMobileOpen(false)}>Contact</MobileLink>
          </nav>

          <div className="px-4 pb-10 mt-auto pt-4">
            <button
              onClick={() => { setMobileOpen(false); setEnquiryOpen(true) }}
              className="btn-primary w-full py-4 text-[16px]"
            >
              Book a free demo
            </button>
          </div>
        </div>
      )}

      <EnquiryModal isOpen={enquiryOpen} onClose={() => setEnquiryOpen(false)} />
    </>
  )
}

function MobileLink({
  to, onClick, children,
}: {
  to: string; onClick: () => void; children: React.ReactNode
}) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className="block px-4 py-3.5 rounded-[14px] text-[17px] font-medium text-[#1B1B1F] hover:text-[#7A1022] hover:bg-[#F4F4F6] transition-colors focus-visible:outline-none focus-visible:bg-[#F4F4F6]"
    >
      {children}
    </Link>
  )
}
