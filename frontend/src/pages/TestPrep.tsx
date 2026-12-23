import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import ServiceCard from '../components/ServiceCard'
import { fetchCourses } from '../utils/api'
import type { CourseService } from '../types'

const CATEGORIES = ['All', 'NAATI CCL', 'English Proficiency']

export default function TestPrep() {
  const [services, setServices]           = useState<CourseService[]>([])
  const [activeCategory, setActiveCategory] = useState('All')
  const [loading, setLoading]             = useState(true)

  useEffect(() => {
    fetchCourses()
      .then((all) => setServices(all.filter((s) => s.slug !== 'spoken-hindi')))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const filtered =
    activeCategory === 'All'
      ? services
      : services.filter((s) => s.category === activeCategory)

  return (
    <main className="min-h-screen" style={{ paddingTop: 76 }}>

      {/* Hero */}
      <section className="py-16 lg:py-24 bg-[#F4F4F6]">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
            <h1
              className="font-heading font-bold text-[#1B1B1F] mb-4"
              style={{ fontSize: 'clamp(32px, 4.5vw, 56px)', letterSpacing: '-0.02em' }}
            >
              Test Prep Courses
            </h1>
            <p className="text-[18px] text-[#55555F] max-w-xl">
              NAATI CCL (Hindi &amp; Telugu), IELTS, PTE, and CELPIP — expert live preparation by M. Swarnalata Brundavani.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter */}
      <section className="bg-white sticky top-[76px] z-30 border-b border-[#E5E5EA]">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <div className="flex gap-1 py-3 overflow-x-auto">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className="flex-shrink-0 px-5 py-2 rounded-[12px] text-[14px] font-medium font-heading transition-colors"
                style={
                  activeCategory === cat
                    ? { background: '#7A1022', color: 'white' }
                    : { color: '#55555F', background: 'transparent' }
                }
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Cards */}
      <section className="py-14 bg-[#F4F4F6]">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          {loading ? (
            <div className="flex justify-center py-24"><div className="spinner" /></div>
          ) : filtered.length === 0 ? (
            <p className="text-center py-24 text-[#55555F]">No courses found.</p>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((s, i) => (
                <ServiceCard key={s.id} service={s} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  )
}
