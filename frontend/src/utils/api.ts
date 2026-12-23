import axios from 'axios'
import type { CourseService, EnquiryRequest, EnquiryResponse, Resource, SiteStats } from '../types'

/* ─── CLIENT ─────────────────────────────────────────── */

const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true'

const http = axios.create({
  baseURL: '/api/v1',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
})

/* ─── MOCK DATA ──────────────────────────────────────── */

import { MOCK_COURSES, MOCK_STATS, MOCK_RESOURCES } from '../content/mockData'

/* ─── COURSES ────────────────────────────────────────── */

export const fetchCourses = (): Promise<CourseService[]> =>
  USE_MOCK
    ? Promise.resolve(MOCK_COURSES)
    : http.get<CourseService[]>('/courses').then((r) => r.data)

export const fetchCourseBySlug = (slug: string): Promise<CourseService> =>
  USE_MOCK
    ? Promise.resolve(
        MOCK_COURSES.find((c) => c.slug === slug) ??
        (() => { throw new Error(`Course not found: ${slug}`) })()
      )
    : http.get<CourseService>(`/courses/${slug}`).then((r) => r.data)

/* ─── STATS ──────────────────────────────────────────── */

export const fetchStats = (): Promise<SiteStats> =>
  USE_MOCK
    ? Promise.resolve(MOCK_STATS)
    : http.get<SiteStats>('/stats').then((r) => r.data)

/* ─── RESOURCES ──────────────────────────────────────── */

export const fetchResources = (params?: {
  course?: string
  type?: string
  page?: number
}): Promise<Resource[]> =>
  USE_MOCK
    ? Promise.resolve(
        params?.course && params.course !== 'All'
          ? MOCK_RESOURCES.filter((r) => r.category === params.course)
          : MOCK_RESOURCES
      )
    : http.get<Resource[]>('/resources', { params }).then((r) => r.data)

/* ─── ENQUIRIES ──────────────────────────────────────── */

export const submitEnquiry = (data: EnquiryRequest): Promise<EnquiryResponse> =>
  USE_MOCK
    ? new Promise((resolve) =>
        setTimeout(() => resolve({ success: true, message: 'Demo request received.' }), 800)
      )
    : http.post<EnquiryResponse>('/enquiries', data).then((r) => r.data)

/* ─── Legacy alias (keep old components working during transition) ── */
export const fetchServices     = fetchCourses
export const fetchServiceBySlug = fetchCourseBySlug
