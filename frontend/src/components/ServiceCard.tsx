import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import type { CourseService, CourseSlug } from '../types'
import EnquiryModal from './EnquiryModal'

interface Props {
  service: CourseService
  index?: number
}

export default function ServiceCard({ service, index = 0 }: Props) {
  const navigate = useNavigate()
  const [enquiryOpen, setEnquiryOpen] = useState(false)

  const detailPath = service.slug === 'spoken-hindi'
    ? '/spoken-hindi'
    : `/test-prep/${service.slug}`

  const priceAvailable = service.pricing.oneOnOne > 0

  // Staggered fade-in via CSS animation delay (no framer-motion on cards)
  const delay = `${index * 60}ms`

  return (
    <>
      <motion.div
        className="bg-white rounded-[24px] p-6 flex flex-col border border-[#E5E5EA]"
        style={{ animationDelay: delay }}
        whileHover={{ y: -5, boxShadow: '0 16px 40px rgba(107,15,26,0.13)' }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
      >
        {/* Category tag */}
        <div className="mb-3">
          <span className="text-[12px] font-semibold uppercase tracking-widest text-[#7A1022]">
            {service.category}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-heading font-bold text-[20px] text-[#1B1B1F] mb-2 leading-snug">
          {service.name}
        </h3>

        {/* Description */}
        <p className="text-[15px] leading-relaxed text-[#55555F] flex-1 mb-5">
          {service.shortDescription}
        </p>

        {/* Price */}
        <div className="mb-5">
          {priceAvailable ? (
            <div className="text-[15px] font-semibold text-[#1B1B1F]">
              From ₹{service.pricing.oneOnOne.toLocaleString('en-IN')}
              <span className="text-[13px] font-normal text-[#55555F] ml-1">/ session</span>
            </div>
          ) : (
            <div className="text-[14px] italic text-[#55555F]">
              Pricing on request — book a free demo
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-2.5">
          <button
            onClick={() => navigate(detailPath)}
            className="btn-outline flex-1 py-2.5 text-[14px] flex items-center justify-center gap-1.5"
          >
            View course <ArrowRight size={14} />
          </button>
          <button
            onClick={() => setEnquiryOpen(true)}
            className="btn-primary flex-1 py-2.5 text-[14px]"
          >
            Enquire
          </button>
        </div>
      </motion.div>

      <EnquiryModal
        isOpen={enquiryOpen}
        onClose={() => setEnquiryOpen(false)}
        defaultCourse={service.slug as CourseSlug}
      />
    </>
  )
}
