import { Routes, Route } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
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
  return (
    <div className="min-h-screen bg-white font-sans">
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/test-prep" element={<TestPrep />} />
          <Route path="/test-prep/:slug" element={<ServiceDetail />} />
          <Route path="/spoken-hindi" element={<SpokenHindi />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </AnimatePresence>
      <Footer />
      <WhatsAppButton />
      <MobileBottomBar />
    </div>
  )
}
