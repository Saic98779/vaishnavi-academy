import { Link } from 'react-router-dom'
import { BRAND_NAME, TEACHER_NAME, CONTACT } from '../content/siteContent'

const hasEmail = CONTACT.email && !CONTACT.email.startsWith('[')

const COURSE_LINKS = [
  { label: 'NAATI CCL Hindi',  to: '/test-prep/naati-ccl-hindi' },
  { label: 'NAATI CCL Telugu', to: '/test-prep/naati-ccl-telugu' },
  { label: 'IELTS',            to: '/test-prep/ielts' },
  { label: 'PTE',              to: '/test-prep/pte' },
  { label: 'CELPIP',          to: '/test-prep/celpip' },
  { label: 'Spoken Hindi',    to: '/spoken-hindi' },
]

const QUICK_LINKS = [
  { label: 'Home',         to: '/' },
  { label: 'Test Prep',    to: '/test-prep' },
  { label: 'Spoken Hindi', to: '/spoken-hindi' },
  { label: 'Resources',    to: '/resources' },
  { label: 'Contact',      to: '/contact' },
  { label: 'About',        to: '/about' },
]

export default function Footer() {
  return (
    <footer style={{ background: '#1B1B1F', color: 'white' }}>
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 pt-16 pb-28 lg:pb-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <div className="font-heading font-bold text-[20px] text-[#0D9488] mb-3">
              {BRAND_NAME}
            </div>
            <p className="text-[15px] leading-relaxed mb-4" style={{ color: 'rgba(255,255,255,0.55)' }}>
              Online language classes by {TEACHER_NAME} — NAATI CCL, IELTS, PTE, CELPIP and Spoken Hindi, live via Google Meet.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-[12px] font-semibold uppercase tracking-widest mb-4" style={{ color: 'rgba(255,255,255,0.4)' }}>
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="text-[15px] transition-colors hover:text-white"
                    style={{ color: 'rgba(255,255,255,0.6)' }}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h3 className="text-[12px] font-semibold uppercase tracking-widest mb-4" style={{ color: 'rgba(255,255,255,0.4)' }}>
              Courses
            </h3>
            <ul className="space-y-2.5">
              {COURSE_LINKS.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="text-[15px] transition-colors hover:text-white"
                    style={{ color: 'rgba(255,255,255,0.6)' }}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-[12px] font-semibold uppercase tracking-widest mb-4" style={{ color: 'rgba(255,255,255,0.4)' }}>
              Contact
            </h3>
            <div className="space-y-3">
              <a
                href={`tel:${CONTACT.phoneRaw}`}
                className="block text-[15px] transition-colors hover:text-white"
                style={{ color: 'rgba(255,255,255,0.6)' }}
              >
                {CONTACT.phone}
              </a>
              <a
                href={CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-[15px] transition-colors hover:text-white"
                style={{ color: 'rgba(255,255,255,0.6)' }}
              >
                WhatsApp
              </a>
              {hasEmail && (
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="block text-[15px] transition-colors hover:text-white"
                  style={{ color: 'rgba(255,255,255,0.6)' }}
                >
                  {CONTACT.email}
                </a>
              )}
              <div className="text-[15px]" style={{ color: 'rgba(255,255,255,0.6)' }}>
                Classes via Google Meet
              </div>
            </div>
          </div>
        </div>

        <div
          className="mt-14 pt-8 flex flex-col sm:flex-row justify-between gap-3 text-[13px]"
          style={{ borderTop: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.35)' }}
        >
          <p>© {new Date().getFullYear()} {BRAND_NAME}. All rights reserved.</p>
          <p>Not affiliated with or endorsed by NAATI, British Council, Pearson, or CELPIP.</p>
        </div>
        <p
          className="mt-4 text-center text-[11px] tracking-widest uppercase"
          style={{ color: 'rgba(255,255,255,0.15)' }}
        >
          {BRAND_NAME}
        </p>
      </div>
    </footer>
  )
}
