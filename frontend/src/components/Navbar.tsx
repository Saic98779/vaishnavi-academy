import { useState, useEffect, useRef } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, ChevronDown } from 'lucide-react'
import EnquiryModal from './EnquiryModal'
import { BRAND_NAME } from '../content/siteContent'

const TEST_PREP_LINKS = [
  { label: 'NAATI CCL Hindi',  to: '/test-prep/naati-ccl-hindi' },
  { label: 'NAATI CCL Telugu', to: '/test-prep/naati-ccl-telugu' },
  { label: 'IELTS',            to: '/test-prep/ielts' },
  { label: 'PTE',              to: '/test-prep/pte' },
  { label: 'CELPIP',          to: '/test-prep/celpip' },
]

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
      if (dropRef.current && !dropRef.current.contains(e.target as Node)) setDropOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  /* Body scroll lock when mobile menu open */
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const isTestPrepActive = location.pathname.startsWith('/test-prep')

  const linkCls = (active: boolean) =>
    `text-[15px] font-medium transition-colors ${active ? 'text-[#7A1022]' : 'text-[#1B1B1F] hover:text-[#7A1022]'}`

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-[#E5E5EA]"
        style={{ height: 76 }}
      >
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 h-full flex items-center justify-between">

          {/* Logo */}
          <Link
            to="/"
            className="font-heading font-bold text-[22px] text-[#7A1022] leading-none flex-shrink-0"
          >
            {BRAND_NAME}
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
            <NavLink to="/" end className={({ isActive }) => linkCls(isActive)}>Home</NavLink>

            {/* Test Prep dropdown */}
            <div ref={dropRef} className="relative">
              <button
                className={`${linkCls(isTestPrepActive)} flex items-center gap-1`}
                onClick={() => setDropOpen((v) => !v)}
                aria-expanded={dropOpen}
                aria-haspopup="true"
              >
                Test Prep
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-200 ${dropOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {dropOpen && (
                <div
                  className="absolute top-full left-0 mt-2 w-52 bg-white rounded-[16px] border border-[#E5E5EA] py-1.5 z-50"
                  style={{ boxShadow: '0 8px 24px rgba(0,0,0,0.12)' }}
                >
                  {TEST_PREP_LINKS.map((l) => (
                    <Link
                      key={l.to}
                      to={l.to}
                      onClick={() => setDropOpen(false)}
                      className="block px-4 py-2.5 text-[14px] text-[#1B1B1F] hover:text-[#7A1022] hover:bg-[#F4F4F6] transition-colors"
                    >
                      {l.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <NavLink to="/spoken-hindi" className={({ isActive }) => linkCls(isActive)}>Spoken Hindi</NavLink>
            <NavLink to="/resources"   className={({ isActive }) => linkCls(isActive)}>Resources</NavLink>
            <NavLink to="/contact"     className={({ isActive }) => linkCls(isActive)}>Contact</NavLink>
          </nav>

          {/* CTA + hamburger */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setEnquiryOpen(true)}
              className="btn-primary hidden lg:inline-flex px-5 py-2.5 text-[14px]"
              data-demo-btn
            >
              Book a free demo
            </button>
            <button
              className="lg:hidden p-2 text-[#1B1B1F]"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen menu */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-white flex flex-col overflow-y-auto lg:hidden"
          style={{ paddingTop: 76 }}
        >
          <nav className="flex flex-col px-5 py-6 gap-1" aria-label="Mobile navigation">
            <MobileLink to="/"            onClick={() => setMobileOpen(false)}>Home</MobileLink>

            <div className="text-[13px] font-semibold uppercase tracking-widest text-[#55555F] px-4 pt-5 pb-2">
              Test Prep
            </div>
            {TEST_PREP_LINKS.map((l) => (
              <MobileLink key={l.to} to={l.to} onClick={() => setMobileOpen(false)} indent>
                {l.label}
              </MobileLink>
            ))}

            <MobileLink to="/spoken-hindi" onClick={() => setMobileOpen(false)}>Spoken Hindi</MobileLink>
            <MobileLink to="/resources"   onClick={() => setMobileOpen(false)}>Resources</MobileLink>
            <MobileLink to="/contact"     onClick={() => setMobileOpen(false)}>Contact</MobileLink>
          </nav>

          <div className="px-5 pb-10 mt-auto">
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
  to, onClick, children, indent,
}: {
  to: string; onClick: () => void; children: React.ReactNode; indent?: boolean
}) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className={`block rounded-[12px] font-medium text-[#1B1B1F] hover:text-[#7A1022] hover:bg-[#F4F4F6] transition-colors ${
        indent ? 'pl-8 py-2.5 text-[16px]' : 'px-4 py-3 text-[17px]'
      }`}
    >
      {children}
    </Link>
  )
}
