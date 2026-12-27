import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './components/Navbar'
import ScrollToTop from './components/ScrollToTop'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import MobileBottomBar from './components/MobileBottomBar'
import Home from './pages/Home'
import TestPrep from './pages/TestPrep'
import ServiceDetail from './pages/ServiceDetail'
import SpokenHindi from './pages/SpokenHindi'
import Resources from './pages/Resources'
import Contact from './pages/Contact'
import About from './pages/About'

export default function App() {
  const location = useLocation()

  return (
    <div className="min-h-screen bg-white font-sans">
      <ScrollToTop />
      <Navbar />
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
      <Footer />
      <WhatsAppButton />
      <MobileBottomBar />
    </div>
  )
}
