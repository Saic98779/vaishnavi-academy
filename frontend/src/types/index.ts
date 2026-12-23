/* ─── COURSE / API TYPES ─────────────────────────────── */

export interface Pricing {
  oneOnOne: number
  group: number
}

export interface CourseService {
  id: string
  name: string
  slug: string
  category: string
  description: string
  shortDescription: string
  icon: string
  colorFrom: string
  colorTo: string
  features: string[]
  highlights: string[]
  pricing: Pricing
  duration: string
  sortOrder: number
}

export type TeachingMode = 'ONE_TO_ONE' | 'GROUP'

export interface EnquiryRequest {
  name: string
  phone: string
  email?: string
  courseSlug: string
  teachingMode: TeachingMode
  preferredDateTime?: string
  timeZone?: string
  message?: string
  consent: boolean
  sourcePage?: string
  utm?: string
  _honeypot?: string   // spam trap — must be empty
}

export interface EnquiryResponse {
  success: boolean
  message: string
  id?: string
}

export interface Resource {
  id: string
  title: string
  description: string
  type: string
  category: string
  icon: string
  url: string
  free: boolean
  createdAt: string
}

export interface YearlyData {
  year: number
  students: number
}

export interface CourseEnrollment {
  course: string
  count: number
  color: string
}

export interface SiteStats {
  totalStudents: number
  totalCourses: number
  yearlyData: YearlyData[]
  courseEnrollments: CourseEnrollment[]
}

/* ─── UI TYPES ───────────────────────────────────────── */

export type CourseSlug =
  | 'naati-ccl-hindi'
  | 'naati-ccl-telugu'
  | 'ielts'
  | 'pte'
  | 'celpip'
  | 'spoken-hindi'

export interface CourseOption {
  slug: CourseSlug
  label: string
  shortLabel: string
}

export interface TeachingModeOption {
  value: TeachingMode
  label: string
  shortLabel: string
}
