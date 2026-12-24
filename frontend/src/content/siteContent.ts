/**
 * siteContent.ts
 * ──────────────
 * Single source of truth for all copy, placeholder values, and
 * business data displayed on the site.
 *
 * Lines marked [PLACEHOLDER] must be confirmed by the teacher
 * before the site goes live. Search this file for [PLACEHOLDER].
 */

/* ─── BUSINESS FACTS ─────────────────────────────────── */

export const BRAND_NAME = 'Vaishnavi Language Academy'
export const BRAND_TAGLINE = 'Expert language coaching, live and personal.'
export const SPOKEN_HINDI_BRAND = 'Vaishnavi Spoken Hindi Tutorials'
export const TEACHER_NAME = 'M. Swarnalata Brundavani'
export const TEACHER_SHORT = 'Swarnalata ma\'am'

export const QUALIFICATIONS = [
  'M.A. Hindi',
  'PG in Translations',
  'Hindi Pandit Training',
]

export const EXPERIENCE = {
  spokenHindi: 23,       // years
  naatiHindi:  11.5,     // years
  naatiTelugu: 7,        // years
  ielts:       6,        // years
  pte:         6,        // years
  celpip:      6,        // years
}

export const CONTACT = {
  phone:        '+91 79894 85645',
  phoneRaw:     '+917989485645',
  whatsappUrl:  'https://wa.me/917989485645',
  email:        '[EMAIL — PLACEHOLDER]',
  classMethod:  'Google Meet (online)',
}

export const PLACEHOLDER = {
  totalStudents:    '[TOTAL STUDENTS — PLACEHOLDER]',
  studentsPerYear:  '[STUDENTS PER YEAR — PLACEHOLDER]',
  email:            '[EMAIL — PLACEHOLDER]',
  portrait:         null as string | null,  // set to portrait URL when available
  batchStart:       '[NEXT BATCH DATE — PLACEHOLDER]',

  // Pricing (INR unless noted) — confirm per course + mode
  price_naatiHindi_1to1:    '[₹ — PLACEHOLDER]',
  price_naatiHindi_group:   '[₹ — PLACEHOLDER]',
  price_naatiTelugu_1to1:   '[₹ — PLACEHOLDER]',
  price_naatiTelugu_group:  '[₹ — PLACEHOLDER]',
  price_ielts_1to1:         '[₹ — PLACEHOLDER]',
  price_ielts_group:        '[₹ — PLACEHOLDER]',
  price_pte_1to1:           '[₹ — PLACEHOLDER]',
  price_pte_group:          '[₹ — PLACEHOLDER]',
  price_celpip_1to1:        '[₹ — PLACEHOLDER]',
  price_celpip_group:       '[₹ — PLACEHOLDER]',
  price_spokenHindi_1to1:   '[₹ — PLACEHOLDER]',
  price_spokenHindi_group:  '[₹ — PLACEHOLDER]',
}

/* ─── COURSE META ────────────────────────────────────── */

export const COURSE_META = {
  'naati-ccl-hindi': {
    name:             'NAATI CCL Hindi',
    shortName:        'NAATI Hindi',
    nativeScript:     'हिन्दी',
    nativeScriptLang: 'devanagari',
    tagline:          'Earn 5 PR points for Australian migration with expert NAATI CCL Hindi coaching.',
    teacherYears:     11.5,
    freeStudyMaterial: '[CONFIRM — PLACEHOLDER]',
    scriptExample:    'स्वास्थ्य सेवाओं के बारे में बातचीत',
    scriptExampleEn:  'Conversation about health services',
  },
  'naati-ccl-telugu': {
    name:             'NAATI CCL Telugu',
    shortName:        'NAATI Telugu',
    nativeScript:     'తెలుగు',
    nativeScriptLang: 'telugu',
    tagline:          'Earn 5 PR points with expert NAATI CCL Telugu coaching — 7+ years specialised experience.',
    teacherYears:     7,
    freeStudyMaterial: '[CONFIRM — PLACEHOLDER]',
    scriptExample:    'సమాజ సేవల సంభాషణ',
    scriptExampleEn:  'Community services dialogue',
  },
  'ielts': {
    name:             'IELTS',
    shortName:        'IELTS',
    nativeScript:     null,
    nativeScriptLang: null,
    tagline:          'Comprehensive IELTS preparation — Listening, Reading, Writing and Speaking — 6+ years teaching experience.',
    teacherYears:     6,
    freeStudyMaterial: true,
    scriptExample:    null,
    scriptExampleEn:  null,
  },
  'pte': {
    name:             'PTE',
    shortName:        'PTE',
    nativeScript:     null,
    nativeScriptLang: null,
    tagline:          'PTE Academic preparation with computer-based test strategies and AI-scoring techniques — 6+ years teaching experience.',
    teacherYears:     6,
    freeStudyMaterial: true,
    scriptExample:    null,
    scriptExampleEn:  null,
  },
  'celpip': {
    name:             'CELPIP',
    shortName:        'CELPIP',
    nativeScript:     null,
    nativeScriptLang: null,
    tagline:          'CELPIP preparation for Canadian PR and citizenship applications — 6+ years teaching experience.',
    teacherYears:     6,
    freeStudyMaterial: true,
    scriptExample:    null,
    scriptExampleEn:  null,
  },
  'spoken-hindi': {
    name:             'Spoken Hindi',
    shortName:        'Spoken Hindi',
    nativeScript:     'हिन्दी बोलना',
    nativeScriptLang: 'devanagari',
    tagline:          'Learn Hindi confidently — speaking, grammar, vocabulary, and daily conversations for all levels.',
    teacherYears:     23,
    freeStudyMaterial: '[CONFIRM — PLACEHOLDER]',
    scriptExample:    'आज आप कैसे हैं?',
    scriptExampleEn:  'How are you today?',
  },
}

/* ─── HOME PAGE PATHS ────────────────────────────────── */

export const GOAL_PATHS = [
  {
    id: 'naati',
    heading: 'NAATI CCL for Australia',
    sub: 'Add 5 vital points to your PR application.',
    courses: ['naati-ccl-hindi', 'naati-ccl-telugu'],
    ctaLabel: 'View NAATI courses',
    ctaPath:  '/test-prep',
    icon: 'au',
  },
  {
    id: 'english',
    heading: 'English test preparation',
    sub: 'IELTS, PTE, and CELPIP for university or migration.',
    courses: ['ielts', 'pte', 'celpip'],
    ctaLabel: 'View English courses',
    ctaPath:  '/test-prep',
    icon: 'english',
  },
  {
    id: 'hindi',
    heading: 'Speak Hindi confidently',
    sub: 'Live online classes for all levels, from beginner to advanced.',
    courses: ['spoken-hindi'],
    ctaLabel: 'Explore Spoken Hindi',
    ctaPath:  '/spoken-hindi',
    icon: 'hindi',
  },
]

/* ─── HOW CLASSES WORK ───────────────────────────────── */

export const HOW_IT_WORKS = [
  {
    step: 1,
    title: 'Book a free demo',
    desc:  'Fill in the short form or message on WhatsApp. No commitment needed.',
  },
  {
    step: 2,
    title: 'Agree a learning plan',
    desc:  'The teacher assesses your current level and designs your programme together with you.',
  },
  {
    step: 3,
    title: 'Join live on Google Meet',
    desc:  'Attend interactive sessions at times that suit India and Australian time zones.',
  },
  {
    step: 4,
    title: 'Practise with real feedback',
    desc:  'Work through exam tasks, dialogues, or conversations with direct, personalised feedback.',
  },
]

/* ─── FAQ ────────────────────────────────────────────── */

export const FAQ_GENERAL = [
  {
    q: 'What is the class format?',
    a: 'All sessions are live, interactive classes conducted one-to-one or in small groups via Google Meet. You need a device with a camera and microphone, and a stable internet connection.',
  },
  {
    q: 'What time zones do you accommodate?',
    a: 'The teacher holds sessions to suit both India (IST) and Australia (AEST/AEDT) time zones. When booking, you can specify your preferred time and the schedule will be confirmed from available slots.',
  },
  {
    q: 'What is included in the course?',
    a: 'Course fees cover all live sessions, session recordings (where applicable), and practice exercises. Free study material is provided for IELTS, PTE, and CELPIP. Please ask about other courses at the time of enquiry.',
  },
  {
    q: 'Is there a free trial?',
    a: 'Yes — a free 30-minute demo session is available for every course before you commit to enrolment. Use the booking button on this page to request one.',
  },
  {
    q: 'What is the difference between 1-on-1 and group sessions?',
    a: '1-on-1 sessions offer fully personalised attention, flexible scheduling, and direct feedback on your individual weaknesses. Group sessions cost less and allow peer practice, which is especially useful for speaking and dialogue exercises.',
  },
  {
    q: 'What if I cannot attend a session?',
    a: 'Please inform the teacher at least 24 hours in advance. Missed sessions may be rescheduled subject to availability. Session-recording policies vary by course.',
  },
]

/* ─── TEACHER BIO ────────────────────────────────────── */

export const TEACHER_BIO = `M. Swarnalata Brundavani — widely known through her Vaishnavi Spoken Hindi Tutorials — holds a Master of Arts in Hindi and a Postgraduate Qualification in Translation, complemented by Hindi Pandit training. This academic foundation, together with decades of classroom experience, gives her a rare depth of pedagogical insight.

Her specialisation in NAATI CCL Hindi and Telugu preparation has made her a sought-after trainer for Indian-background students pursuing Australian Permanent Residency. NAATI CCL adds 5 crucial points to EOI scores.

For English proficiency — IELTS, PTE, and CELPIP — she brings the same rigour and personalised attention that has become her hallmark. All classes are conducted online via Google Meet, making expert preparation accessible from anywhere.

Her teaching approach: understand each student's current level, target weaknesses precisely, and build confidence through structured practice.`

/* ─── NOTICE ─────────────────────────────────────────── */

// Remind the developer/teacher to fill in all [PLACEHOLDER] values before launch.
export const PLACEHOLDERS_TO_FILL = [
  'EMAIL',
  'TOTAL STUDENTS',
  'STUDENTS PER YEAR',
  'NEXT BATCH DATE',
  'All pricing fields per course and mode',
  'Free study material availability for NAATI Hindi, NAATI Telugu, Spoken Hindi',
  'Teacher portrait photo (set PLACEHOLDER.portrait)',
]
