
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'

import StarBackground from './components/StarBackground'
import Navbar from './components/Navbar'
import MusicPlayer from './components/MusicPlayer'

import Welcome from './pages/Welcome'
import OurStory from './pages/OurStory'
import ThingsILove from './pages/ThingsILove'
import Memories from './pages/Memories'
import LoveLetter from './pages/LoveLetter'
import Finale from './pages/Finale'
import YouKeptMeClose from './pages/YouKeptMeClose'

function App() {
  const location = useLocation()

  return (
    <div className="relative min-h-screen bg-[#080507] text-white">

      <StarBackground />

      <Navbar />

      <MusicPlayer />

      <AnimatePresence mode="wait">

        <Routes location={location} key={location.pathname}>

          <Route path="/" element={<Welcome />} />

          <Route path="/our-story" element={<OurStory />} />

          <Route path="/things-i-love" element={<ThingsILove />} />

          <Route path="/memories" element={<Memories />} />

          <Route path="/love-letter" element={<LoveLetter />} />

          <Route path="/finale" element={<Finale />} />

          <Route path="/you-kept-me-close" element={<YouKeptMeClose />} />

          <Route path="*" element={<Navigate to="/" replace />} />

        </Routes>

      </AnimatePresence>

    </div>
  )
}

export default App
