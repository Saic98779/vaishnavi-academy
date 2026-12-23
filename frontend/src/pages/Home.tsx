import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, ChevronUp, ArrowRight } from 'lucide-react'
import HeroSection from '../components/HeroSection'
import StatsSection from '../components/StatsSection'
import EnquiryModal, { useAutoPopup } from '../components/EnquiryModal'
import { TEACHER_BIO, QUALIFICATIONS, HOW_IT_WORKS, FAQ_GENERAL } from '../content/siteContent'

/* ─── Course logo badges ──────────────────────────────── */
function CourseLogo({ slug }: { slug: string }) {
  const configs: Record<string, {
    bg: string; label: string; sub: string; flag?: string; script?: string; scriptFont?: string
  }> = {
    'naati-ccl-hindi': {
      bg: 'linear-gradient(135deg,#7A1022,#4A0812)',
      label: 'NAATI', sub: 'CCL', flag: '🇦🇺',
    },
    'naati-ccl-telugu': {
      bg: 'linear-gradient(135deg,#0F766E,#064E3B)',
      label: 'NAATI', sub: 'CCL', flag: '🇦🇺',
      script: 'తె', scriptFont: 'telugu',
    },
    'ielts': {
      bg: 'linear-gradient(135deg,#1D4ED8,#1E3A8A)',
      label: 'IELTS', sub: '', flag: '🇬🇧',
    },
    'pte': {
      bg: 'linear-gradient(135deg,#EA580C,#9A3412)',
      label: 'PTE', sub: 'Academic', flag: '🌐',
    },
    'celpip': {
      bg: 'linear-gradient(135deg,#0369A1,#0C4A6E)',
      label: 'CEL', sub: 'PIP', flag: '🇨🇦',
    },
    'spoken-hindi': {
      bg: 'linear-gradient(135deg,#0D9488,#065F46)',
      label: 'हिन्दी', sub: 'Spoken', flag: '🇮🇳',
    },
  }

  const c = configs[slug]
  if (!c) return null

  return (
    <div
      className="w-[52px] h-[52px] rounded-[14px] flex-shrink-0 relative overflow-hidden flex flex-col items-center justify-center"
      style={{ background: c.bg }}
      aria-hidden="true"
    >
      {/* Script overlay for telugu */}
      {c.script && (
        <span
          className={`font-${c.scriptFont} text-[22px] leading-none text-white/90`}
          style={{ lineHeight: 1 }}
        >
          {c.script}
        </span>
      )}
      {!c.script && (
        <>
          <span className="text-white font-black text-[12px] leading-none tracking-tight">
            {c.label}
          </span>
          {c.sub && (
            <span className="text-white/70 font-bold text-[8px] tracking-wider mt-0.5">
              {c.sub}
            </span>
          )}
        </>
      )}
      {/* Country flag — bottom-right corner */}
      {c.flag && (
        <span className="absolute bottom-0.5 right-1 text-[11px] leading-none">
          {c.flag}
        </span>
      )}
    </div>
  )
}

const COURSES_LIST = [
  {
    slug: 'naati-ccl-hindi',
    name: 'NAATI CCL Hindi',
    desc: 'Earn 5 PR points for Australian migration. Live coaching with 11½ years of specialist experience.',
    path: '/test-prep/naati-ccl-hindi',
  },
  {
    slug: 'naati-ccl-telugu',
    name: 'NAATI CCL Telugu',
    desc: 'Expert NAATI CCL Telugu preparation covering all community dialogue categories.',
    path: '/test-prep/naati-ccl-telugu',
  },
  {
    slug: 'ielts',
    name: 'IELTS',
    desc: 'Comprehensive preparation for Listening, Reading, Writing and Speaking — all four bands.',
    path: '/test-prep/ielts',
  },
  {
    slug: 'pte',
    name: 'PTE Academic',
    desc: 'Computer-based test strategies and AI-scoring techniques for a high PTE score.',
    path: '/test-prep/pte',
  },
  {
    slug: 'celpip',
    name: 'CELPIP',
    desc: 'CELPIP preparation for Canadian PR and citizenship applications.',
    path: '/test-prep/celpip',
  },
  {
    slug: 'spoken-hindi',
    name: 'Spoken Hindi',
    desc: 'Natural, conversational Hindi from beginner to advanced — with a native speaker.',
    path: '/spoken-hindi',
  },
]

const EXERCISES = [
  {
    id: 'naati-ccl-hindi',
    tab: 'NAATI CCL Hindi',
    instruction: 'Listen to the dialogue and interpret it into Hindi.',
    prompt: '[Audio sample — to be provided by teacher]',
    modelAnswer: '[Model interpretation — to be verified by teacher]',
  },
  {
    id: 'naati-ccl-telugu',
    tab: 'NAATI CCL Telugu',
    instruction: 'Listen to the dialogue and interpret it into Telugu.',
    prompt: '[Audio sample — to be provided by teacher]',
    modelAnswer: '[Model interpretation — to be verified by teacher]',
  },
  {
    id: 'ielts',
    tab: 'IELTS',
    instruction: 'Task 1 mini-exercise: Describe the main trend shown in the data below.',
    prompt: '[Sample chart or graph — to be provided by teacher]',
    modelAnswer: '[Model answer — to be verified by teacher]',
  },
  {
    id: 'pte',
    tab: 'PTE',
    instruction: 'Read Aloud practice: Read the following sentence clearly and fluently.',
    prompt: '"The community centre offers a range of services for local residents throughout the year."',
    modelAnswer: 'Focus on: clear pronunciation, natural rhythm, and confident delivery.',
  },
  {
    id: 'spoken-hindi',
    tab: 'Spoken Hindi',
    instruction: 'Write a sentence to introduce yourself in Hindi.',
    prompt: 'Think about: your name, where you are from, what you do.',
    modelAnswer: 'Example: मेरा नाम [नाम] है। मैं [शहर] से हूँ।\n(Mera naam [naam] hai. Main [sheher] se hoon.)',
  },
]

export default function Home() {
  const [enquiryOpen, setEnquiryOpen] = useState(false)
  const [openFaq,     setOpenFaq]     = useState<number | null>(null)
  const { autoOpen,   dismissAuto }   = useAutoPopup()

  return (
    <>
      {/* 1. HERO */}
      <HeroSection />

      {/* 2. COURSES */}
      <section className="py-16 lg:py-[112px] bg-white" id="courses">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <div className="flex items-end justify-between gap-4 mb-10">
            <h2
              className="font-heading font-bold text-[#1B1B1F]"
              style={{ fontSize: 'clamp(28px, 3.5vw, 44px)', letterSpacing: '-0.02em' }}
            >
              Courses
            </h2>
            <p className="text-[14px] text-[#55555F] hidden sm:block">
              3 languages · 5 exams · students in India &amp; Australia
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {COURSES_LIST.map((course) => (
              <Link
                key={course.slug}
                to={course.path}
                className="group rounded-[20px] border border-[#E5E5EA] p-5 flex items-start gap-4 bg-white hover:border-[#7A1022]/30 hover:shadow-menu transition-all"
              >
                <CourseLogo slug={course.slug} />
                <div className="flex-1 min-w-0">
                  <h3 className="font-heading font-bold text-[16px] text-[#1B1B1F] mb-1 group-hover:text-[#7A1022] transition-colors">
                    {course.name}
                  </h3>
                  <p className="text-[13px] text-[#55555F] leading-relaxed">
                    {course.desc}
                  </p>
                </div>
                <ArrowRight
                  size={16}
                  className="flex-shrink-0 mt-0.5 transition-colors group-hover:text-[#7A1022]"
                />
              </Link>
            ))}
          </div>

          <div className="mt-10">
            <button
              onClick={() => setEnquiryOpen(true)}
              className="btn-primary px-8 py-3.5 text-[16px]"
            >
              Book a free demo
            </button>
          </div>
        </div>
      </section>

      {/* 3. EXPERIENCE */}
      <StatsSection />

      {/* 4. MEET YOUR TEACHER */}
      <section className="py-16 lg:py-[112px] bg-white" id="meet-teacher">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-[3fr_2fr] gap-14 items-start">

            <div>
              <h2
                className="font-heading font-bold text-[#1B1B1F] mb-6"
                style={{ fontSize: 'clamp(28px, 3.5vw, 44px)', letterSpacing: '-0.02em' }}
              >
                Meet your teacher
              </h2>
              <div className="space-y-4 text-[17px] leading-relaxed text-[#55555F]">
                {TEACHER_BIO.split('\n\n').map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div className="rounded-[24px] p-7 bg-[#F4F4F6]">
                <h3 className="font-heading font-semibold text-[16px] text-[#1B1B1F] mb-4">
                  Qualifications
                </h3>
                <ul className="space-y-3">
                  {QUALIFICATIONS.map((q) => (
                    <li key={q} className="flex items-start gap-3 text-[15px] text-[#55555F]">
                      <span
                        className="mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0 bg-[#0D9488]"
                        aria-hidden="true"
                      />
                      {q}
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#7A1022] hover:underline underline-offset-2"
              >
                Read the full bio →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. HOW CLASSES WORK */}
      <section className="py-16 lg:py-[112px] bg-[#F4F4F6]" id="how-it-works">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <h2
            className="font-heading font-bold text-[#1B1B1F] mb-12 text-center"
            style={{ fontSize: 'clamp(28px, 3.5vw, 44px)', letterSpacing: '-0.02em' }}
          >
            How classes work
          </h2>

          <div className="relative">
            {/* Connecting line — desktop only */}
            <div
              className="absolute hidden lg:block top-5 h-px bg-[#E5E5EA]"
              style={{ left: '5%', right: '5%' }}
              aria-hidden="true"
            />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {HOW_IT_WORKS.map((step) => (
              <div key={step.step} className="relative">
                {/* Step number */}
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center font-heading font-bold text-white text-[16px] mb-4 relative z-10"
                  style={{ background: '#7A1022' }}
                >
                  {step.step}
                </div>
                <h3 className="font-heading font-semibold text-[17px] text-[#1B1B1F] mb-2">
                  {step.title}
                </h3>
                <p className="text-[15px] leading-relaxed text-[#55555F]">{step.desc}</p>
              </div>
            ))}
          </div>
          </div>{/* end relative wrapper */}

          <div className="text-center mt-12">
            <button
              onClick={() => setEnquiryOpen(true)}
              className="btn-primary px-8 py-3.5 text-[16px]"
            >
              Book a free demo
            </button>
          </div>
        </div>
      </section>

      {/* 6. TRY A QUESTION */}
      <section className="py-16 lg:py-[112px] bg-white" id="try-a-question">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <h2
            className="font-heading font-bold text-[#1B1B1F] mb-10"
            style={{ fontSize: 'clamp(28px, 3.5vw, 44px)', letterSpacing: '-0.02em' }}
          >
            Try a question
          </h2>
          <TryAQuestion onDemoClick={() => setEnquiryOpen(true)} />
        </div>
      </section>

      {/* 7. FAQ */}
      <section className="py-16 lg:py-[112px] bg-white" id="faq">
        <div className="max-w-[800px] mx-auto px-5 sm:px-8">
          <h2
            className="font-heading font-bold text-[#1B1B1F] mb-10"
            style={{ fontSize: 'clamp(28px, 3.5vw, 44px)', letterSpacing: '-0.02em' }}
          >
            Frequently asked questions
          </h2>

          <div className="space-y-2">
            {FAQ_GENERAL.map((item, i) => (
              <div
                key={i}
                className="rounded-[16px] border overflow-hidden transition-colors"
                style={{ borderColor: openFaq === i ? '#7A1022' : '#E5E5EA', borderWidth: 1.5 }}
              >
                <button
                  className="w-full px-6 py-4 text-left flex items-start justify-between gap-4"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  aria-expanded={openFaq === i}
                >
                  <span className="font-heading font-semibold text-[16px] text-[#1B1B1F]">
                    {item.q}
                  </span>
                  {openFaq === i
                    ? <ChevronUp size={18} className="flex-shrink-0 mt-0.5 text-[#7A1022]" />
                    : <ChevronDown size={18} className="flex-shrink-0 mt-0.5 text-[#55555F]" />
                  }
                </button>
                {openFaq === i && (
                  <div
                    className="px-6 pb-5 text-[15px] leading-relaxed text-[#55555F] border-t border-[#E5E5EA]"
                  >
                    <p className="pt-4">{item.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CLOSING CTA — maroon */}
      <section className="py-16 lg:py-24" style={{ background: '#7A1022' }}>
        <div className="max-w-[800px] mx-auto px-5 sm:px-8 text-center">
          <h2 className="font-heading font-bold text-white mb-4" style={{ fontSize: 'clamp(28px, 3vw, 40px)' }}>
            Start with a free 30-minute demo session.
          </h2>
          <p className="text-[18px] mb-8" style={{ color: 'rgba(255,255,255,0.7)' }}>
            No commitment. Meet the teacher, ask your questions, and experience the class first-hand.
          </p>
          <button
            onClick={() => setEnquiryOpen(true)}
            className="inline-flex items-center justify-center bg-[#F2B01E] text-[#1B1B1F] font-semibold rounded-[12px] px-10 py-4 text-[17px] transition-colors hover:bg-[#e0a018]"
          >
            Book a free demo
          </button>
        </div>
      </section>

      {/* Auto popup */}
      <EnquiryModal
        isOpen={autoOpen || enquiryOpen}
        onClose={() => { setEnquiryOpen(false); dismissAuto() }}
      />
    </>
  )
}

/* ─── Try a Question widget ──────────────────────────── */

function TryAQuestion({ onDemoClick }: { onDemoClick: () => void }) {
  const [activeTab,  setActiveTab]  = useState(0)
  const [revealed,   setRevealed]   = useState(false)
  const [userAnswer, setUserAnswer] = useState('')

  const ex = EXERCISES[activeTab]

  const handleTabChange = (i: number) => {
    setActiveTab(i)
    setRevealed(false)
    setUserAnswer('')
  }

  return (
    <div className="rounded-[24px] border border-[#E5E5EA] overflow-hidden bg-white">
      {/* Tabs */}
      <div className="flex overflow-x-auto border-b border-[#E5E5EA]">
        {EXERCISES.map((e, i) => (
          <button
            key={e.id}
            onClick={() => handleTabChange(i)}
            className="flex-shrink-0 px-5 py-3.5 text-[14px] font-medium font-heading transition-colors"
            style={
              activeTab === i
                ? { color: '#7A1022', borderBottom: '2px solid #7A1022', background: '#fef2f4' }
                : { color: '#55555F', borderBottom: '2px solid transparent' }
            }
          >
            {e.tab}
          </button>
        ))}
      </div>

      <div className="p-6 lg:p-8">
        <p className="text-[16px] font-medium text-[#1B1B1F] mb-4">{ex.instruction}</p>

        <div className="rounded-[12px] px-5 py-4 mb-5 text-[15px] text-[#55555F] bg-[#F4F4F6]">
          {ex.prompt}
        </div>

        <textarea
          rows={3}
          value={userAnswer}
          onChange={(e) => setUserAnswer(e.target.value)}
          placeholder="Type your answer here…"
          className="input-field resize-none mb-4"
          aria-label="Your answer"
        />

        {!revealed ? (
          <button
            onClick={() => setRevealed(true)}
            className="btn-primary px-6 py-2.5 text-[15px]"
          >
            Reveal model answer
          </button>
        ) : (
          <div className="rounded-[12px] px-5 py-4 mb-4 bg-[#F4F4F6] border border-[#E5E5EA]">
            <div className="text-[11px] uppercase tracking-widest font-heading font-semibold mb-2 text-[#7A1022]">
              Model answer
            </div>
            <p className="text-[15px] leading-relaxed text-[#1B1B1F] whitespace-pre-line">
              {ex.modelAnswer}
            </p>
          </div>
        )}

        <div className="mt-6 pt-5 border-t border-[#E5E5EA]">
          <p className="text-[15px] text-[#55555F] mb-3">
            Want feedback on your answer from the teacher?
          </p>
          <button onClick={onDemoClick} className="btn-primary px-7 py-2.5 text-[15px]">
            Get feedback in a free demo
          </button>
        </div>
      </div>
    </div>
  )
}
