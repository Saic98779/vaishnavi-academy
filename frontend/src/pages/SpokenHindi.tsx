import { useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle, ChevronDown, Video } from 'lucide-react'
import EnquiryModal from '../components/EnquiryModal'
import { EXPERIENCE, FAQ_GENERAL, CONTACT } from '../content/siteContent'

const WHAT_YOU_LEARN = [
  'Spoken Hindi — natural, conversational fluency',
  'Hindi grammar explained in a clear, practical way',
  'Vocabulary for everyday situations',
  'Sentence structure and word order',
  'Daily-use Hindi phrases and expressions',
  'Hindi phrases and expressions for business persons',
  'Hindi conversations at all levels: beginner to advanced',
]

const LEVELS = [
  { level: 'Beginner',     desc: 'No prior knowledge required. Start from the basics of Hindi sounds, alphabet, and simple sentences.' },
  { level: 'Intermediate', desc: 'Build on existing knowledge. Expand vocabulary, improve fluency, and practise more complex conversation.' },
  { level: 'Advanced',     desc: 'Refine grammar, work on nuance, idioms, and confident communication in a wide range of contexts.' },
]

const waText = encodeURIComponent('Hi, I\'m interested in Spoken Hindi classes.')

export default function SpokenHindi() {
  const [enquiryOpen, setEnquiryOpen] = useState(false)
  const [openFaq,     setOpenFaq]     = useState<number | null>(null)

  return (
    <>
      <main className="min-h-screen bg-white" style={{ paddingTop: 76 }}>

        {/* ── Hero ──────────────────────────────────── */}
        <section className="py-16 lg:py-24 bg-[#F4F4F6]">
          <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
            <div className="grid lg:grid-cols-[3fr_2fr] gap-10 items-start">

              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
                <div
                  className="font-devanagari text-[36px] font-bold mb-2"
                  style={{ color: '#0D9488' }}
                  lang="hi"
                >
                  हिन्दी बोलना
                </div>

                <h1
                  className="font-heading font-bold text-[#1B1B1F] mb-4 leading-tight"
                  style={{ fontSize: 'clamp(32px, 4.5vw, 56px)', letterSpacing: '-0.02em' }}
                >
                  Spoken Hindi
                </h1>

                <p className="text-[18px] leading-relaxed text-[#55555F] mb-6 max-w-xl">
                  Learn Hindi confidently — speaking, grammar, vocabulary, and daily conversations — for all levels, from beginner to advanced.
                </p>

                <div className="flex flex-wrap gap-4 text-[14px] text-[#55555F] mb-8">
                  <span className="flex items-center gap-1.5"><Video size={14} />Google Meet</span>
                  <span className="flex items-center gap-1.5">
                    <CheckCircle size={14} style={{ color: '#7A1022' }} />
                    {EXPERIENCE.spokenHindi} years teaching Hindi
                  </span>
                  <span className="flex items-center gap-1.5">
                    <CheckCircle size={14} style={{ color: '#7A1022' }} />
                    Native speaker
                  </span>
                  <span className="flex items-center gap-1.5">
                    <CheckCircle size={14} style={{ color: '#7A1022' }} />
                    All levels
                  </span>
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={() => setEnquiryOpen(true)}
                    className="btn-primary px-8 py-3.5 text-[16px]"
                  >
                    Book a free demo
                  </button>
                  <a
                    href={`${CONTACT.whatsappUrl}?text=${waText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline px-8 py-3.5 text-[16px]"
                  >
                    Ask on WhatsApp
                  </a>
                </div>
              </motion.div>

              {/* Pricing card */}
              <motion.div
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3, delay: 0.1 }}
                className="pricing-sticky"
              >
                <div
                  className="bg-white rounded-[24px] p-6 border border-[#E5E5EA]"
                  style={{ boxShadow: '0 8px 24px rgba(0,0,0,0.08)' }}
                >
                  <h3 className="font-heading font-semibold text-[17px] text-[#1B1B1F] mb-4">
                    Book a free demo
                  </h3>
                  <div className="rounded-[12px] px-4 py-3 text-[15px] mb-4 text-center italic text-[#55555F] bg-[#F4F4F6]">
                    Pricing on request — discuss at your free demo
                  </div>
                  <p className="text-[13px] text-center text-[#55555F] mb-4">
                    Class times available in IST and Australian time zones.
                    <br />Your time zone:{' '}
                    <strong className="text-[#1B1B1F]">
                      {Intl.DateTimeFormat().resolvedOptions().timeZone}
                    </strong>
                  </p>
                  <button
                    onClick={() => setEnquiryOpen(true)}
                    className="btn-primary w-full py-3.5 text-[15px] mb-3"
                  >
                    Book a free demo
                  </button>
                  <a
                    href={`${CONTACT.whatsappUrl}?text=${waText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-[12px] text-white text-[14px] font-semibold"
                    style={{ background: '#25D366' }}
                  >
                    Ask on WhatsApp
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── About + What you'll learn ─────────────── */}
        <section className="py-16 lg:py-[112px] bg-white">
          <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
            <div className="grid lg:grid-cols-2 gap-12">

              <div>
                <h2 className="font-heading font-bold text-[28px] text-[#1B1B1F] mb-5">
                  About this course
                </h2>
                <p className="text-[16px] leading-relaxed text-[#55555F] mb-5">
                  Learning Spoken Hindi from a native speaker with {EXPERIENCE.spokenHindi} years of teaching
                  experience means you get more than just vocabulary lists — you get the rhythm, the patterns,
                  and the natural flow of real Hindi conversation.
                </p>
                <p className="text-[16px] leading-relaxed text-[#55555F] mb-6">
                  Classes are conducted live, one-to-one or in small groups, via Google Meet. Whether you are a
                  complete beginner or looking to refine your existing Hindi, the course is shaped around your
                  starting point and goals.
                </p>

                <div className="space-y-3">
                  {LEVELS.map((l) => (
                    <div
                      key={l.level}
                      className="rounded-[16px] px-5 py-4 bg-[#F4F4F6] border border-[#E5E5EA]"
                    >
                      <div className="font-heading font-semibold text-[15px] text-[#1B1B1F] mb-1">{l.level}</div>
                      <p className="text-[14px] text-[#55555F]">{l.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="font-heading font-bold text-[28px] text-[#1B1B1F] mb-5">
                  What you will learn
                </h2>
                <ul className="space-y-3 mb-6">
                  {WHAT_YOU_LEARN.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <CheckCircle size={17} className="flex-shrink-0 mt-0.5" style={{ color: '#0D9488' }} />
                      <span className="text-[16px] text-[#55555F]">{f}</span>
                    </li>
                  ))}
                </ul>

                {/* Hindi example phrase */}
                <div className="rounded-[16px] p-5 bg-[#F4F4F6] border border-[#E5E5EA]">
                  <div className="text-[11px] uppercase tracking-widest font-heading font-semibold mb-2 text-[#55555F]">
                    Example phrase
                  </div>
                  <div className="font-devanagari text-[26px] font-bold text-[#7A1022] mb-1" lang="hi">
                    आज आप कैसे हैं?
                  </div>
                  <div className="text-[14px] text-[#55555F]">Aaj aap kaise hain? — How are you today?</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Experience ────────────────────────────── */}
        <section className="py-16 lg:py-24" style={{ background: '#0F172A' }}>
          <div className="max-w-[800px] mx-auto px-5 sm:px-8 text-center">
            <h2
              className="font-heading font-bold text-white mb-4"
              style={{ fontSize: 'clamp(28px, 3.5vw, 44px)', letterSpacing: '-0.02em' }}
            >
              {EXPERIENCE.spokenHindi} years teaching Spoken Hindi
            </h2>
            <p className="text-[17px] leading-relaxed max-w-xl mx-auto" style={{ color: 'rgba(255,255,255,0.65)' }}>
              With {EXPERIENCE.spokenHindi} years of dedicated experience teaching Spoken Hindi, the teacher
              has worked with students at every level — from complete beginners to those reaching advanced fluency.
            </p>
          </div>
        </section>

        {/* ── FAQ ───────────────────────────────────── */}
        <section className="py-16 lg:py-[112px] bg-white">
          <div className="max-w-[800px] mx-auto px-5 sm:px-8">
            <h2 className="font-heading font-bold text-[28px] text-[#1B1B1F] mb-8">Common questions</h2>
            <div className="space-y-2">
              {FAQ_GENERAL.slice(0, 4).map((item, i) => (
                <div
                  key={i}
                  className="rounded-[16px] border overflow-hidden"
                  style={{ borderColor: openFaq === i ? '#7A1022' : '#E5E5EA', borderWidth: 1.5 }}
                >
                  <button
                    className="w-full px-6 py-4 text-left flex items-start justify-between gap-4"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  >
                    <span className="font-heading font-semibold text-[15px] text-[#1B1B1F]">{item.q}</span>
                    <ChevronDown
                      size={18}
                      className="flex-shrink-0 mt-0.5 transition-transform"
                      style={{ color: openFaq === i ? '#7A1022' : '#55555F', transform: openFaq === i ? 'rotate(180deg)' : 'none' }}
                    />
                  </button>
                  {openFaq === i && (
                    <div className="px-6 pb-5 pt-1 text-[15px] leading-relaxed text-[#55555F] border-t border-[#E5E5EA]">
                      <p className="pt-3">{item.a}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ───────────────────────────────────── */}
        <section className="py-16 lg:py-24" style={{ background: '#7A1022' }}>
          <div className="max-w-[800px] mx-auto px-5 sm:px-8 text-center">
            <h2 className="font-heading font-bold text-white mb-3" style={{ fontSize: 'clamp(24px, 3vw, 36px)' }}>
              Start speaking Hindi
            </h2>
            <p className="text-[16px] mb-8" style={{ color: 'rgba(255,255,255,0.7)' }}>
              Book a free 30-minute demo session and experience the class before committing.
            </p>
            <button
              onClick={() => setEnquiryOpen(true)}
              className="inline-flex items-center justify-center bg-[#0D9488] text-[#1B1B1F] font-semibold rounded-[12px] px-10 py-4 text-[17px] transition-colors hover:bg-[#e0a018]"
            >
              Book a free demo
            </button>
          </div>
        </section>
      </main>

      <EnquiryModal
        isOpen={enquiryOpen}
        onClose={() => setEnquiryOpen(false)}
        defaultCourse="spoken-hindi"
      />
    </>
  )
}
