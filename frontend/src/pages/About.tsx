import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CheckCircle } from 'lucide-react'
import { TEACHER_NAME, QUALIFICATIONS, EXPERIENCE, TEACHER_BIO, BRAND_NAME, BRAND_TAGLINE } from '../content/siteContent'
import EnquiryModal from '../components/EnquiryModal'

const COURSES_OFFERED = [
  { label: 'NAATI CCL Hindi',  to: '/test-prep/naati-ccl-hindi' },
  { label: 'NAATI CCL Telugu', to: '/test-prep/naati-ccl-telugu' },
  { label: 'IELTS',            to: '/test-prep/ielts' },
  { label: 'PTE Academic',     to: '/test-prep/pte' },
  { label: 'CELPIP',           to: '/test-prep/celpip' },
  { label: 'Spoken Hindi',     to: '/spoken-hindi' },
]

const EXPERIENCE_CARDS = [
  {
    years:  `${EXPERIENCE.spokenHindi}`,
    label:  'Years teaching Spoken Hindi',
    desc:   'Native Hindi speaker guiding students from beginner to confident, conversational fluency.',
  },
  {
    years:  `${EXPERIENCE.naatiHindi}`,
    label:  'Years teaching NAATI CCL Hindi',
    desc:   'Specialist NAATI CCL Hindi preparation with deep knowledge of test formats and community dialogue topics.',
  },
  {
    years:  `${EXPERIENCE.naatiTelugu}+`,
    label:  'Years teaching NAATI CCL Telugu',
    desc:   'Expert NAATI CCL Telugu coaching covering all official community dialogue categories.',
  },
  {
    years:  `${EXPERIENCE.ielts}+`,
    label:  'Years teaching IELTS · PTE · CELPIP',
    desc:   'English proficiency test preparation with personalised strategies for each exam format.',
  },
]

export default function About() {
  const [enquiryOpen, setEnquiryOpen] = useState(false)

  return (
    <>
      <main className="min-h-screen bg-white" style={{ paddingTop: 76 }}>

        {/* ── Hero ──────────────────────────────────── */}
        <section className="py-16 lg:py-24 bg-[#F4F4F6]">
          <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
              <p className="text-[13px] font-semibold uppercase tracking-widest text-[#7A1022] mb-3">
                Your language teacher
              </p>
              <h1
                className="font-heading font-bold text-[#1B1B1F] mb-4 leading-tight"
                style={{ fontSize: 'clamp(32px, 4.5vw, 56px)', letterSpacing: '-0.02em' }}
              >
                {TEACHER_NAME}
              </h1>
              <p className="text-[18px] text-[#55555F] mb-2">
                Language Teacher · {BRAND_NAME}
              </p>
              <p className="text-[14px] italic mb-6" style={{ color: '#7A1022' }}>
                {BRAND_TAGLINE}
              </p>

              {/* Qualification badges */}
              <div className="flex flex-wrap gap-2">
                {QUALIFICATIONS.map((q) => (
                  <span
                    key={q}
                    className="flex items-center gap-1.5 text-[13px] font-medium px-4 py-2 rounded-full bg-white border border-[#E5E5EA] text-[#1B1B1F]"
                  >
                    <CheckCircle size={13} style={{ color: '#0D9488' }} aria-hidden="true" />
                    {q}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── Bio + courses ─────────────────────────── */}
        <section className="py-16 lg:py-[112px] bg-white">
          <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
            <div className="grid lg:grid-cols-[3fr_2fr] gap-14">

              {/* Bio */}
              <div>
                <h2
                  className="font-heading font-bold text-[#1B1B1F] mb-6"
                  style={{ fontSize: 'clamp(24px, 3vw, 36px)', letterSpacing: '-0.02em' }}
                >
                  A lifetime dedicated to language education
                </h2>
                <div className="space-y-4 text-[16px] leading-relaxed text-[#55555F]">
                  {TEACHER_BIO.split('\n\n').map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Courses offered */}
                <div className="rounded-[24px] p-7 bg-[#F4F4F6] border border-[#E5E5EA]">
                  <h3 className="font-heading font-semibold text-[16px] text-[#1B1B1F] mb-5">
                    Courses offered
                  </h3>
                  <ul className="space-y-3">
                    {COURSES_OFFERED.map((c) => (
                      <li key={c.to}>
                        <Link
                          to={c.to}
                          className="flex items-center gap-3 text-[14px] font-medium text-[#7A1022] hover:underline underline-offset-2"
                        >
                          <CheckCircle size={14} style={{ color: '#0D9488' }} />
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA */}
                <div className="rounded-[24px] p-7 bg-[#F4F4F6] border border-[#E5E5EA]">
                  <h3 className="font-heading font-semibold text-[16px] text-[#1B1B1F] mb-2">
                    Book a free demo
                  </h3>
                  <p className="text-[14px] text-[#55555F] mb-5">
                    Meet the teacher and experience a live class before you commit.
                  </p>
                  <button
                    onClick={() => setEnquiryOpen(true)}
                    className="btn-primary w-full py-3 text-[14px]"
                  >
                    Book a free demo
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Experience ────────────────────────────── */}
        <section className="py-16 lg:py-[112px] bg-[#F4F4F6]">
          <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
            <h2
              className="font-heading font-bold text-[#1B1B1F] mb-10 text-center"
              style={{ fontSize: 'clamp(24px, 3vw, 36px)', letterSpacing: '-0.02em' }}
            >
              Years of expertise
            </h2>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-[1000px] mx-auto">
              {EXPERIENCE_CARDS.map(({ years, label, desc }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: i * 0.08 }}
                  className="bg-white rounded-[24px] p-6 border border-[#E5E5EA]"
                >
                  <div
                    className="font-heading font-bold mb-2"
                    style={{ fontSize: 'clamp(36px, 4vw, 48px)', color: '#7A1022', letterSpacing: '-0.02em' }}
                  >
                    {years}
                  </div>
                  <div className="font-heading font-semibold text-[14px] text-[#1B1B1F] mb-3">{label}</div>
                  <p className="text-[13px] leading-relaxed text-[#55555F]">{desc}</p>
                </motion.div>
              ))}
            </div>

            <p className="text-center text-[12px] text-[#55555F] mt-6">
              Note: These experience periods may overlap. Total years should not be added.
            </p>
          </div>
        </section>

        {/* ── CTA ───────────────────────────────────── */}
        <section className="py-16 lg:py-24" style={{ background: '#7A1022' }}>
          <div className="max-w-[800px] mx-auto px-5 sm:px-8 text-center">
            <h2
              className="font-heading font-bold text-white mb-3"
              style={{ fontSize: 'clamp(24px, 3vw, 36px)' }}
            >
              Learn from the teacher directly
            </h2>
            <p className="text-[16px] mb-8" style={{ color: 'rgba(255,255,255,0.7)' }}>
              Book a free 30-minute demo session and experience live teaching first-hand.
            </p>
            <button
              onClick={() => setEnquiryOpen(true)}
              className="inline-flex items-center justify-center bg-[#0D9488] text-[#1B1B1F] font-semibold rounded-[12px] px-10 py-4 text-[17px] transition-colors hover:bg-[#e0a018]"
            >
              Book a free demo session
            </button>
          </div>
        </section>
      </main>

      <EnquiryModal
        isOpen={enquiryOpen}
        onClose={() => setEnquiryOpen(false)}
      />
    </>
  )
}
