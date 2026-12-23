import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Search, ExternalLink, Lock } from 'lucide-react'
import { fetchResources } from '../utils/api'
import type { Resource } from '../types'

const CATEGORIES = ['All', 'NAATI', 'IELTS', 'PTE', 'CELPIP', 'Spoken Hindi']

export default function Resources() {
  const [resources, setResources] = useState<Resource[]>([])
  const [category,  setCategory]  = useState('All')
  const [search,    setSearch]    = useState('')
  const [loading,   setLoading]   = useState(true)

  useEffect(() => {
    fetchResources()
      .then(setResources)
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const filtered = resources.filter((r) => {
    const catMatch    = category === 'All' || r.category === category
    const searchMatch = !search ||
      r.title.toLowerCase().includes(search.toLowerCase()) ||
      r.description.toLowerCase().includes(search.toLowerCase())
    return catMatch && searchMatch
  })

  return (
    <main className="min-h-screen bg-white" style={{ paddingTop: 76 }}>

      {/* ── Hero ──────────────────────────────────── */}
      <section className="py-16 lg:py-24 bg-[#F4F4F6]">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
            <h1
              className="font-heading font-bold text-[#1B1B1F] mb-4"
              style={{ fontSize: 'clamp(32px, 4.5vw, 56px)', letterSpacing: '-0.02em' }}
            >
              Study Resources
            </h1>
            <p className="text-[18px] text-[#55555F] max-w-xl">
              Guides, vocabulary lists, and strategies curated by M. Swarnalata Brundavani to give you a head-start.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Filter bar ────────────────────────────── */}
      <section className="bg-white sticky top-[76px] z-30 border-b border-[#E5E5EA]">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 py-3">
          {/* Search */}
          <div className="relative mb-3">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#55555F]" />
            <input
              type="search"
              placeholder="Search resources…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input-field pl-10 py-2.5 text-[14px]"
              aria-label="Search resources"
            />
          </div>

          {/* Category tabs */}
          <div className="flex gap-1 overflow-x-auto">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className="flex-shrink-0 px-5 py-2 rounded-[12px] text-[14px] font-medium font-heading transition-colors"
                style={
                  category === cat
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

      {/* ── Grid ──────────────────────────────────── */}
      <section className="py-14 bg-[#F4F4F6]">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          {loading ? (
            <div className="flex justify-center py-24"><div className="spinner" /></div>
          ) : filtered.length === 0 ? (
            <p className="text-center py-24 text-[#55555F]">No resources match your filters.</p>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filtered.map((r, i) => (
                <ResourceCard key={r.id} resource={r} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  )
}

function ResourceCard({ resource: r, index: i }: { resource: Resource; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3, delay: i * 0.04 }}
      className="bg-white rounded-[24px] p-5 flex flex-col border border-[#E5E5EA] transition-shadow hover:shadow-menu"
    >
      {/* Top row */}
      <div className="flex items-start justify-between mb-4">
        <div
          className="w-10 h-10 rounded-[12px] flex items-center justify-center text-lg flex-shrink-0"
          style={{ background: '#F4F4F6' }}
        >
          📄
        </div>
        {r.free ? (
          <span
            className="text-[11px] font-heading font-semibold px-2.5 py-1 rounded-full"
            style={{ background: 'rgba(37,211,102,0.1)', color: '#1a9e4a' }}
          >
            Free
          </span>
        ) : (
          <span
            className="flex items-center gap-1 text-[11px] font-heading font-semibold px-2.5 py-1 rounded-full bg-[#F4F4F6] text-[#55555F]"
          >
            <Lock size={9} /> Premium
          </span>
        )}
      </div>

      {/* Meta */}
      <span className="text-[11px] uppercase tracking-widest font-heading font-semibold text-[#7A1022] mb-1">
        {r.category} · {r.type}
      </span>

      {/* Title + description */}
      <h3 className="font-heading font-semibold text-[15px] text-[#1B1B1F] leading-snug mb-2">
        {r.title}
      </h3>
      <p className="text-[13px] leading-relaxed text-[#55555F] flex-1 mb-5">
        {r.description}
      </p>

      {/* CTA */}
      <a
        href={r.url}
        target={r.url !== '#' ? '_blank' : undefined}
        rel="noopener noreferrer"
        className="btn-outline w-full py-2.5 text-[13px] flex items-center justify-center gap-1.5"
      >
        {r.free ? 'Access resource' : 'Get access'}
        <ExternalLink size={12} />
      </a>
    </motion.div>
  )
}
