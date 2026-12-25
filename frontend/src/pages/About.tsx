import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { TEACHER_NAME } from '../content/siteContent'
import EnquiryModal from '../components/EnquiryModal'

export default function About() {
  const [enquiryOpen, setEnquiryOpen] = useState(false)

  return (
    <>
      <main className="min-h-screen bg-white" style={{ paddingTop: 76 }}>

        {/* ── 1. Hero ───────────────────────────────── */}
        <section style={{ background: '#7A1022' }} className="py-12 lg:py-16">
          <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
              <p className="text-[13px] font-semibold mb-3" style={{ color: '#D9A62E' }}>
                Language trainer and exam coach
              </p>
              <h1
                className="font-heading font-bold text-white mb-5 leading-[1.05]"
                style={{ fontSize: 'clamp(36px, 6vw, 72px)', letterSpacing: '-0.02em' }}
              >
                {TEACHER_NAME}
              </h1>
              <p className="text-[17px] mb-8 max-w-[420px]" style={{ color: 'rgba(255,255,255,0.8)' }}>
                Live, personal coaching for IELTS, PTE, CELPIP and NAATI CCL, for students planning to study, work or settle abroad.
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => setEnquiryOpen(true)}
                  className="inline-flex items-center justify-center font-semibold rounded-[12px] px-6 py-3 text-[15px] transition-colors"
                  style={{ background: '#D9A62E', color: '#1B1B1F' }}
                >
                  Book a free demo
                </button>
                <Link
                  to="/#courses"
                  className="inline-flex items-center justify-center font-semibold rounded-[12px] px-6 py-3 text-[15px] transition-colors"
                  style={{ border: '1.5px solid rgba(255,255,255,0.5)', color: 'white' }}
                >
                  See the courses
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── 2. Stats strip ────────────────────────── */}
        <section style={{ background: '#F4F4F6' }} className="py-8">
          <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-3 gap-6 max-w-[640px]">
              {[
                { stat: 'Decades',    sub: 'of classroom experience' },
                { stat: '5 courses',  sub: 'across English, Hindi and Telugu' },
                { stat: 'Live online', sub: 'on Google Meet, from anywhere' },
              ].map(({ stat, sub }) => (
                <div key={stat}>
                  <div className="font-heading font-bold text-[18px] sm:text-[20px]" style={{ color: '#7A1022' }}>
                    {stat}
                  </div>
                  <div className="text-[13px] text-[#55555F] mt-0.5">{sub}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 3. Which exam ─────────────────────────── */}
        <section className="py-12 lg:py-16 bg-white">
          <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
            <h2
              className="font-heading font-bold text-[#1B1B1F] mb-8"
              style={{ fontSize: 'clamp(24px, 3.5vw, 40px)', letterSpacing: '-0.02em' }}
            >
              Which exam are you preparing for?
            </h2>

            <div className="grid lg:grid-cols-2 gap-5">

              {/* English proficiency card */}
              <div className="rounded-[20px] border border-[#E5E5EA] p-7">
                <h3 className="font-heading font-bold text-[18px] text-[#1B1B1F] mb-1">
                  English proficiency
                </h3>
                <p className="text-[14px] text-[#55555F] mb-6">
                  Coaching built around what each exam actually asks of you.
                </p>
                <div className="space-y-5">
                  {[
                    { name: 'IELTS',        to: '/test-prep/ielts',   desc: 'Listening, reading, writing and speaking' },
                    { name: 'PTE Academic', to: '/test-prep/pte',     desc: 'Computer-based English test for study and migration' },
                    { name: 'CELPIP',       to: '/test-prep/celpip',  desc: 'English test for people moving to Canada' },
                  ].map(({ name, to, desc }) => (
                    <div key={name} className="flex gap-4 items-start">
                      <Link
                        to={to}
                        className="font-semibold text-[14px] w-28 flex-shrink-0 hover:underline underline-offset-2"
                        style={{ color: '#7A1022' }}
                      >
                        {name}
                      </Link>
                      <span className="text-[14px] text-[#55555F] leading-snug">{desc}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* NAATI CCL card */}
              <div className="rounded-[20px] p-7" style={{ background: '#FEF9EC' }}>
                <h3 className="font-heading font-bold text-[18px] text-[#1B1B1F] mb-1">
                  NAATI CCL
                </h3>
                <p className="text-[14px] text-[#55555F] mb-6">
                  For Indian-background students seeking Australian Permanent Residency.
                </p>
                <div className="flex items-baseline gap-2 mb-5">
                  <span
                    className="font-heading font-bold"
                    style={{ fontSize: 'clamp(36px, 5vw, 52px)', color: '#7A1022', letterSpacing: '-0.02em' }}
                  >
                    +5
                  </span>
                  <span className="text-[14px] text-[#55555F] max-w-[180px] leading-snug">
                    points towards your EOI score when you pass
                  </span>
                </div>
                <div className="flex gap-2">
                  <Link
                    to="/test-prep/naati-ccl-telugu"
                    className="inline-flex items-center px-4 py-1.5 rounded-full border text-[13px] font-medium hover:bg-[#7A1022] hover:text-white hover:border-[#7A1022] transition-colors"
                    style={{ borderColor: '#7A1022', color: '#7A1022' }}
                  >
                    Telugu
                  </Link>
                  <Link
                    to="/test-prep/naati-ccl-hindi"
                    className="inline-flex items-center px-4 py-1.5 rounded-full border text-[13px] font-medium hover:bg-[#7A1022] hover:text-white hover:border-[#7A1022] transition-colors"
                    style={{ borderColor: '#7A1022', color: '#7A1022' }}
                  >
                    Hindi
                  </Link>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ── 4. How she teaches ────────────────────── */}
        <section className="py-12 lg:py-16" style={{ background: '#F4F4F6' }}>
          <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
            <h2
              className="font-heading font-bold text-[#1B1B1F] mb-10"
              style={{ fontSize: 'clamp(24px, 3.5vw, 40px)', letterSpacing: '-0.02em' }}
            >
              How she teaches
            </h2>
            <div className="grid sm:grid-cols-3 gap-8 max-w-[800px]">
              {[
                { n: 1, title: 'Find your level',    desc: 'She starts by understanding where you are today.' },
                { n: 2, title: 'Target weak areas',  desc: 'Lessons focus precisely on what is holding your score back.' },
                { n: 3, title: 'Build confidence',   desc: 'Structured practice gets you ready for exam day.' },
              ].map(({ n, title, desc }) => (
                <motion.div
                  key={n}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: n * 0.08 }}
                >
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center font-heading font-bold text-white text-[16px] mb-4"
                    style={{ background: '#7A1022' }}
                  >
                    {n}
                  </div>
                  <h3 className="font-heading font-bold text-[17px] text-[#1B1B1F] mb-2">{title}</h3>
                  <p className="text-[14px] text-[#55555F] leading-relaxed">{desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 5. About + Qualifications ─────────────── */}
        <section className="py-12 lg:py-16 bg-white">
          <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
            <div className="grid lg:grid-cols-[3fr_2fr] gap-14 items-start">

              {/* Bio */}
              <div>
                <h2
                  className="font-heading font-bold text-[#1B1B1F] mb-5"
                  style={{ fontSize: 'clamp(24px, 3.5vw, 40px)', letterSpacing: '-0.02em' }}
                >
                  About the tutor
                </h2>
                <div className="space-y-4 text-[16px] leading-relaxed text-[#55555F]">
                  <p>
                    M. Swarnalata Brundavani is a multi-language trainer who has spent decades in the classroom, guiding learners towards their goals in study, work and migration abroad.
                  </p>
                  <p>
                    Her training in translation and language teaching gives her a deep understanding of how languages work and how students learn them. She brings the same rigour and personal attention to every course.
                  </p>
                </div>
              </div>

              {/* Qualifications */}
              <div>
                <h3 className="font-heading font-bold text-[18px] text-[#1B1B1F] mb-4">
                  Qualifications
                </h3>
                <div className="divide-y divide-[#E5E5EA]">
                  {[
                    'Postgraduate Qualification in Translation',
                    'Master of Arts (Hindi)',
                    'Language teacher training (Hindi Pandit)',
                  ].map((q) => (
                    <div key={q} className="py-3 text-[15px] text-[#55555F]">{q}</div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ── 6. CTA ────────────────────────────────── */}
        <section className="py-12 lg:py-16" style={{ background: '#7A1022' }}>
          <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
              <div>
                <h2
                  className="font-heading font-bold text-white mb-2"
                  style={{ fontSize: 'clamp(24px, 3.5vw, 40px)', letterSpacing: '-0.02em' }}
                >
                  Try a class before you decide
                </h2>
                <p className="text-[15px]" style={{ color: 'rgba(255,255,255,0.75)' }}>
                  Book a free demo on Google Meet and tell her which exam you are taking.
                </p>
              </div>
              <button
                onClick={() => setEnquiryOpen(true)}
                className="inline-flex items-center justify-center font-semibold rounded-[12px] px-7 py-3.5 text-[15px] flex-shrink-0 transition-colors hover:opacity-90"
                style={{ background: '#D9A62E', color: '#1B1B1F' }}
              >
                Book a free demo
              </button>
            </div>
          </div>
        </section>

      </main>

      <EnquiryModal isOpen={enquiryOpen} onClose={() => setEnquiryOpen(false)} />
    </>
  )
}
