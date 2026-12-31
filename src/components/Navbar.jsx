
import { motion } from 'framer-motion'
import { useLocation } from 'react-router-dom'

const pages = [
  { path: '/', label: 'Beginning' },
  { path: '/our-story', label: 'Our Story' },
  { path: '/things-i-love', label: 'About You' },
  { path: '/memories', label: 'Memories' },
  { path: '/love-letter', label: 'Letter' },
  { path: '/finale', label: 'Finale' },
]

function Navbar() {
  const location = useLocation()

  const currentIndex = pages.findIndex(
    (page) => page.path === location.pathname
  )

  return (
    <nav className="fixed top-0 left-0 z-50 flex w-full items-center justify-between border-b border-white/5 bg-black/40 px-6 py-4 backdrop-blur-xl max-sm:px-4">

      <motion.div
        initial={{ opacity: 0, x: -15 }}
        animate={{ opacity: 1, x: 0 }}
        className="text-sm font-semibold tracking-[0.25em] text-white"
      >
        SINCE <span className="text-red-500">THE 29TH.</span>
      </motion.div>

      <div className="flex items-center gap-2">
        {pages.map((page, index) => (
          <div
            key={page.path}
            title={page.label}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              index === currentIndex
                ? 'w-8 bg-red-500 shadow-[0_0_12px_#ef4444]'
                : index < currentIndex
                  ? 'w-3 bg-red-900'
                  : 'w-3 bg-white/20'
            }`}
          />
        ))}
      </div>

      <span className="text-xs tracking-widest text-red-400 max-sm:hidden">
        29 · 07 · 2026
      </span>

    </nav>
  )
}

export default Navbar
