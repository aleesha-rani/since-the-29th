
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Heart,
  Sparkles,
  Infinity,
  ArrowRight,
} from 'lucide-react'

import PageTransition from '../components/PageTransition'
import { finalMessage } from '../data/anniversaryContent'

function Finale() {
  const navigate = useNavigate()

  return (
    <PageTransition>
      <main className="relative h-[100svh] w-full flex items-center justify-center overflow-hidden px-5 py-6 text-white">

        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-700/15 blur-[150px]" />

        <div className="pointer-events-none absolute left-0 top-0 h-64 w-64 rounded-full bg-red-900/10 blur-[100px]" />

        <div className="pointer-events-none absolute bottom-0 right-0 h-64 w-64 rounded-full bg-rose-900/10 blur-[100px]" />

        <div className="relative z-10 mx-auto w-full max-w-3xl text-center">

          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, type: 'spring' }}
            className="mx-auto mb-5 flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full border border-red-500/30 bg-red-950/50 shadow-[0_0_60px_rgba(220,38,38,0.3)]"
          >
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, -8, 8, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            >
              <Heart size={36} fill="currentColor" className="text-red-500" />
            </motion.div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mb-3 flex items-center justify-center gap-2 text-[10px] sm:text-xs uppercase tracking-[0.4em] text-red-400"
          >
            <Sparkles size={14} />
            Our Special Day
            <Sparkles size={14} />
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 1 }}
            className="text-3xl font-bold leading-tight sm:text-5xl md:text-6xl"
          >
            {finalMessage.heading}
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 1 }}
            transition={{ delay: 1, duration: 0.9 }}
            className="mt-4 text-xl font-semibold text-red-400 sm:text-3xl"
          >
            {finalMessage.title}
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: '100%' }}
            transition={{ delay: 1.3, duration: 1 }}
            className="mx-auto my-5 h-px max-w-xs bg-gradient-to-r from-transparent via-red-500 to-transparent"
          />

          <div className="space-y-3 text-xs leading-6 text-white/65 sm:space-y-4 sm:text-base sm:leading-7">

            {finalMessage.paragraphs.map((paragraph, index) => (
              <motion.p
                key={index}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 1.5 + index * 0.2,
                  duration: 0.7,
                }}
              >
                {paragraph}
              </motion.p>
            ))}

          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.5 }}
            className="mt-7"
          >
            <Infinity size={26} className="mx-auto mb-2 text-red-500" />

            <p className="text-xs tracking-[0.4em] text-white/30">
              29 · 07 · 2026
            </p>

            <p className="mt-2 text-sm text-red-400">
              Since The 29th. ❤️
            </p>
          </motion.div>

        </div>

        {/* Next Page Button - Bottom Right */}

        <motion.button
          type="button"
          onClick={() => navigate('/you-kept-me-close')}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 2.8, duration: 0.8 }}
          whileHover={{ scale: 1.06, x: -5 }}
          whileTap={{ scale: 0.95 }}
          className="absolute bottom-5 right-5 sm:bottom-8 sm:right-8 z-20 flex items-center gap-2 rounded-full border border-red-500/40 bg-gradient-to-r from-red-950 to-red-800 px-5 py-3 text-xs font-semibold text-white shadow-[0_0_25px_rgba(220,38,38,0.2)] sm:px-7 sm:py-4 sm:text-sm"
        >
          <Heart size={16} />
          Next Page
          <ArrowRight size={16} />
        </motion.button>

      </main>
    </PageTransition>
  )
}

export default Finale
