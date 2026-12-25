import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, User, Users, Video, ChevronDown, CheckCircle } from 'lucide-react'
import { fetchCourseBySlug } from '../utils/api'
import type { CourseService, TeachingMode, CourseSlug } from '../types'
import EnquiryModal from '../components/EnquiryModal'
import { COURSE_META, FAQ_GENERAL, CONTACT } from '../content/siteContent'

export default function ServiceDetail() {
  const { slug }   = useParams<{ slug: string }>()
  const navigate   = useNavigate()
  const [service,  setService]  = useState<CourseService | null>(null)
  const [loading,  setLoading]  = useState(true)
  const [notFound, setNotFound] = useState(false)
  const [mode,     setMode]     = useState<TeachingMode>('ONE_TO_ONE')
  const [openFaq,  setOpenFaq]  = useState<number | null>(null)
  const [enquiryOpen, setEnquiry] = useState(false)

  useEffect(() => {
    if (!slug) return
    setLoading(true)
    setNotFound(false)
    fetchCourseBySlug(slug)
      .then((s) => { setService(s); setLoading(false) })
      .catch(() => { setNotFound(true); setLoading(false) })
  }, [slug])

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center" style={{ paddingTop: 76 }}>
      <div className="spinner" />
    </div>
  )

  if (notFound || !service) return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4 text-center px-5" style={{ paddingTop: 76 }}>
      <h2 className="font-heading font-bold text-[28px] text-[#1B1B1F]">Course not found</h2>
      <p className="text-[16px] text-[#55555F]">We couldn't load this course. Please try again or browse all courses.</p>
      <button onClick={() => navigate('/test-prep')} className="btn-primary px-6 py-3 text-[15px]">
        View all courses
      </button>
    </div>
  )

  const meta       = COURSE_META[service.slug as keyof typeof COURSE_META]
  const isNaati    = service.category === 'NAATI CCL'
  const priceAvail = service.pricing.oneOnOne > 0
  const price      = mode === 'ONE_TO_ONE' ? service.pricing.oneOnOne : service.pricing.group
  const localTz    = Intl.DateTimeFormat().resolvedOptions().timeZone
  const tzLabel    = localTz === 'Asia/Kolkata' ? 'IST' : localTz

  const waText = `Hi, I'm interested in ${service.name} (${mode === 'ONE_TO_ONE' ? '1-on-1' : 'Group'} sessions).`
  const waUrl  = `${CONTACT.whatsappUrl}?text=${encodeURIComponent(waText)}`

  return (
    <>
      <main className="min-h-screen bg-white" style={{ paddingTop: 76 }}>

        {/* ── Hero ──────────────────────────────────── */}
        <section className="py-14 bg-[#F4F4F6]">
          <div className="max-w-[1240px] mx-auto px-5 sm:px-8">

            {/* Back */}
            <button
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 text-[14px] text-[#55555F] hover:text-[#1B1B1F] transition-colors mb-8"
            >
              <ArrowLeft size={16} /> Back
            </button>

            <div className="grid lg:grid-cols-[3fr_2fr] gap-10 items-start">

              {/* Left */}
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
                <span className="text-[12px] font-semibold uppercase tracking-widest text-[#7A1022] mb-3 block">
                  {service.category}
                </span>

                {/* Native script */}
                {meta?.nativeScript && (
                  <div
                    className={`text-[32px] font-bold mb-2 font-${meta.nativeScriptLang === 'devanagari' ? 'devanagari' : 'telugu'}`}
                    style={{ color: '#0D9488' }}
                    lang={meta.nativeScriptLang === 'devanagari' ? 'hi' : 'te'}
                  >
                    {meta.nativeScript}
                  </div>
                )}

                <h1
                  className="font-heading font-bold text-[#1B1B1F] mb-4 leading-tight"
                  style={{ fontSize: 'clamp(32px, 4vw, 52px)', letterSpacing: '-0.02em' }}
                >
                  {service.name}
                </h1>

                <p className="text-[18px] leading-relaxed text-[#55555F] mb-6 max-w-xl">
                  {meta?.tagline ?? service.shortDescription}
                </p>

                <div className="flex flex-wrap gap-4 text-[14px] text-[#55555F]">
                  <span className="flex items-center gap-1.5"><Video size={14} />Google Meet</span>
                  {meta?.teacherYears && (
                    <span className="flex items-center gap-1.5">
                      <CheckCircle size={14} style={{ color: '#7A1022' }} />
                      {meta.teacherYears} yrs teaching this course
                    </span>
                  )}
                </div>
              </motion.div>

              {/* Right: pricing card — sticky */}
              <motion.div
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3, delay: 0.1 }}
                className="pricing-sticky"
              >
                <div
                  className="bg-white rounded-[24px] p-6 border border-[#E5E5EA]"
                  style={{ boxShadow: '0 8px 24px rgba(0,0,0,0.08)' }}
                >
                  <h3 className="font-heading font-semibold text-[17px] text-[#1B1B1F] mb-4">
                    Choose your session type
                  </h3>

                  {/* Mode toggle */}
                  <div className="flex gap-3 mb-5">
                    {([
                      { v: 'ONE_TO_ONE' as TeachingMode, Icon: User,  label: '1-on-1' },
                      { v: 'GROUP'      as TeachingMode, Icon: Users, label: 'Group' },
                    ] as const).map(({ v, Icon, label }) => (
                      <button
                        key={v}
                        onClick={() => setMode(v)}
                        className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-[12px] text-[14px] font-semibold transition-all"
                        style={
                          mode === v
                            ? { background: '#7A1022', color: 'white', border: '2px solid #7A1022' }
                            : { background: 'white', color: '#1B1B1F', border: '2px solid #E5E5EA' }
                        }
                      >
                        <Icon size={15} /> {label}
                      </button>
                    ))}
                  </div>

                  {/* Price */}
                  <div className="text-center mb-5">
                    {priceAvail ? (
                      <>
                        <div className="font-heading font-bold text-[40px] text-[#1B1B1F]">
                          ₹{price.toLocaleString('en-IN')}
                        </div>
                        <div className="text-[14px] text-[#55555F] mt-1">
                          for {service.duration} · {mode === 'ONE_TO_ONE' ? 'private' : 'group'}
                        </div>
                      </>
                    ) : (
                      <div className="text-[15px] italic text-[#55555F] py-3">
                        Pricing on request — book a free demo to discuss
                      </div>
                    )}
                  </div>

                  {/* Timezone note */}
                  <p className="text-[13px] text-center text-[#55555F] mb-4">
                    Classes available in IST and Australian time zones.
                    <br />Your time zone: <strong className="text-[#1B1B1F]">{tzLabel}</strong>
                  </p>

                  <button
                    onClick={() => setEnquiry(true)}
                    className="btn-primary w-full py-3.5 text-[15px] mb-3"
                  >
                    Book a free demo
                  </button>

                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-[12px] text-white text-[14px] font-semibold transition-opacity hover:opacity-90"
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
                <p className="text-[16px] leading-relaxed text-[#55555F] mb-6">
                  {service.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {service.highlights.map((h) => (
                    <span
                      key={h}
                      className="text-[13px] px-4 py-2 rounded-full border border-[#E5E5EA] text-[#55555F]"
                    >
                      {h}
                    </span>
                  ))}
                </div>

                {isNaati && meta?.scriptExample && (
                  <div className="mt-6 rounded-[16px] p-5 bg-[#F4F4F6]">
                    <div className="text-[11px] uppercase tracking-widest font-heading font-semibold mb-2 text-[#55555F]">
                      Example dialogue topic
                    </div>
                    <div
                      className={`text-[22px] font-bold font-${meta.nativeScriptLang === 'devanagari' ? 'devanagari' : 'telugu'}`}
                      style={{ color: '#7A1022' }}
                      lang={meta.nativeScriptLang === 'devanagari' ? 'hi' : 'te'}
                    >
                      {meta.scriptExample}
                    </div>
                    <div className="text-[14px] text-[#55555F] mt-1">{meta.scriptExampleEn}</div>
                  </div>
                )}
              </div>

              <div>
                <h2 className="font-heading font-bold text-[28px] text-[#1B1B1F] mb-5">
                  What you will learn
                </h2>
                <ul className="space-y-3">
                  {service.features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <CheckCircle size={17} className="flex-shrink-0 mt-0.5" style={{ color: '#0D9488' }} />
                      <span className="text-[16px] text-[#55555F]">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ── Specialist experience ─────────────────── */}
        {meta?.teacherYears && (
          <section className="py-16 lg:py-[112px] bg-[#F4F4F6]">
            <div className="max-w-[800px] mx-auto px-5 sm:px-8 text-center">
              <h2 className="font-heading font-bold text-[28px] text-[#1B1B1F] mb-4">
                Specialist experience
              </h2>
              <p className="text-[16px] leading-relaxed text-[#55555F]">
                The teacher has{' '}
                <strong className="text-[#1B1B1F]">{meta.teacherYears} years</strong> of dedicated experience
                teaching <strong className="text-[#1B1B1F]">{service.name}</strong>, developing an in-depth
                understanding of test requirements, effective preparation strategies, and common student challenges.
              </p>
            </div>
          </section>
        )}

        {/* ── Free study material ───────────────────── */}
        {meta?.freeStudyMaterial === true && (
          <section className="py-10 bg-white">
            <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
              <div className="rounded-[24px] p-6 flex items-center gap-5 bg-[#F4F4F6] border border-[#E5E5EA]">
                <div
                  className="w-12 h-12 rounded-[12px] flex items-center justify-center flex-shrink-0"
                  style={{ background: '#0D9488' }}
                >
                  <CheckCircle size={22} className="text-white" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-[16px] text-[#1B1B1F] mb-1">
                    Free study material included
                  </h3>
                  <p className="text-[15px] text-[#55555F]">
                    Study material for {service.name} is provided at no extra cost as part of your enrolment.
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ── FAQ ───────────────────────────────────── */}
        <section className="py-16 lg:py-[112px] bg-[#F4F4F6]">
          <div className="max-w-[800px] mx-auto px-5 sm:px-8">
            <h2 className="font-heading font-bold text-[28px] text-[#1B1B1F] mb-8">
              Common questions
            </h2>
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
                      style={{
                        color: openFaq === i ? '#7A1022' : '#55555F',
                        transform: openFaq === i ? 'rotate(180deg)' : 'none',
                      }}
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

        {/* ── Closing CTA ───────────────────────────── */}
        <section className="py-16 lg:py-24" style={{ background: '#7A1022' }}>
          <div className="max-w-[800px] mx-auto px-5 sm:px-8 text-center">
            <h2 className="font-heading font-bold text-white mb-3" style={{ fontSize: 'clamp(24px, 3vw, 36px)' }}>
              Ready to get started with {service.name}?
            </h2>
            <p className="text-[16px] mb-8" style={{ color: 'rgba(255,255,255,0.7)' }}>
              Book a free demo session and speak to the teacher before you commit.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                onClick={() => setEnquiry(true)}
                className="inline-flex items-center justify-center bg-[#0D9488] text-[#1B1B1F] font-semibold rounded-[12px] px-8 py-3.5 text-[16px] transition-colors hover:bg-[#e0a018]"
              >
                Book a free demo
              </button>
              <a
                href={waUrl} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 px-8 py-3.5 rounded-[12px] text-white text-[16px] font-semibold transition-opacity hover:opacity-90"
                style={{ background: '#25D366' }}
              >
                Ask on WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>

      <EnquiryModal
        isOpen={enquiryOpen}
        onClose={() => setEnquiry(false)}
        defaultCourse={service.slug as CourseSlug}
        defaultMode={mode}
      />
    </>
  )
}
