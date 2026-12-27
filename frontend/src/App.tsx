import { lazy, Suspense } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './components/Navbar'
import ScrollToTop from './components/ScrollToTop'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import MobileBottomBar from './components/MobileBottomBar'

const Home          = lazy(() => import('./pages/Home'))
const TestPrep      = lazy(() => import('./pages/TestPrep'))
const ServiceDetail = lazy(() => import('./pages/ServiceDetail'))
const SpokenHindi   = lazy(() => import('./pages/SpokenHindi'))
const Resources     = lazy(() => import('./pages/Resources'))
const Contact       = lazy(() => import('./pages/Contact'))
const About         = lazy(() => import('./pages/About'))

const PageFallback = () => <div style={{ minHeight: 'calc(100vh - 76px)' }} />

export default function App() {
  const location = useLocation()

  return (
    <div className="min-h-screen bg-white font-sans">
      <ScrollToTop />
      <Navbar />
      <Suspense fallback={<PageFallback />}>
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            className="w-full"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
          >
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/test-prep" element={<TestPrep />} />
              <Route path="/test-prep/:slug" element={<ServiceDetail />} />
              <Route path="/spoken-hindi" element={<SpokenHindi />} />
              <Route path="/resources" element={<Resources />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/about" element={<About />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </Suspense>
      <Footer />
      <WhatsAppButton />
      <MobileBottomBar />
    </div>
  )
}
