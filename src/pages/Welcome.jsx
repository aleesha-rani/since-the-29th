
import { motion } from 'framer-motion'
import { Heart, Sparkles } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import NextButton from '../components/NextButton'
import { anniversaryDetails } from '../data/anniversaryContent'

const roses = [
  { left: '2%', top: '8%', size: '110px', delay: 0 },
  { right: '3%', top: '10%', size: '125px', delay: 0.7 },
  { left: '5%', bottom: '12%', size: '135px', delay: 1.2 },
  { right: '4%', bottom: '9%', size: '115px', delay: 0.4 },
  { left: '23%', top: '5%', size: '65px', delay: 1.5 },
  { right: '22%', bottom: '5%', size: '75px', delay: 0.9 },
]

const petals = Array.from({ length: 18 }, (_, i) => ({
  left: `${(i * 17 + 7) % 100}%`,
  delay: i * 0.45,
  duration: 7 + (i % 5),
  size: 12 + (i % 4) * 5,
}))

function Welcome() {
  return (
    <PageTransition>
      <main className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#080204] px-5 pb-24 pt-20 text-center">

        {/* Background glow */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(130,0,25,0.28),transparent_65%)]" />

        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-red-900/20 shadow-[0_0_100px_rgba(180,0,35,0.12)]" />

        {/* Large red roses */}
        {roses.map((rose, i) => (
          <motion.div
            key={i}
            className="pointer-events-none absolute z-0 select-none drop-shadow-[0_0_25px_rgba(190,0,35,0.55)]"
            style={{
              left: rose.left,
              right: rose.right,
              top: rose.top,
              bottom: rose.bottom,
              fontSize: rose.size,
            }}
            animate={{
              y: [0, -15, 0],
              rotate: [0, 7, -7, 0],
              scale: [1, 1.06, 1],
            }}
            transition={{
              duration: 5 + i,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: rose.delay,
            }}
          >
            🌹
          </motion.div>
        ))}

        {/* Falling petals */}
        {petals.map((petal, i) => (
          <motion.div
            key={i}
            className="pointer-events-none absolute top-[-30px] z-[1] text-red-600/70"
            style={{
              left: petal.left,
              fontSize: petal.size,
            }}
            animate={{
              y: ['0vh', '110vh'],
              x: [0, 35, -25, 15],
              rotate: [0, 180, 360],
              opacity: [0, 0.9, 0.8, 0],
            }}
            transition={{
              duration: petal.duration,
              repeat: Infinity,
              delay: petal.delay,
              ease: 'linear',
            }}
          >
            ❀
          </motion.div>
        ))}

        {/* Small glowing hearts */}
        {[0, 1, 2, 3, 4, 5].map((item) => (
          <motion.div
            key={item}
            className="pointer-events-none absolute z-[1] text-red-500/40"
            style={{
              left: `${12 + item * 15}%`,
              top: `${18 + (item % 3) * 27}%`,
            }}
            animate={{
              y: [0, -25, 0],
              opacity: [0.2, 0.8, 0.2],
              scale: [0.8, 1.2, 0.8],
            }}
            transition={{
              duration: 4 + item,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: item * 0.5,
            }}
          >
            <Heart size={18 + item * 5} fill="currentColor" />
          </motion.div>
        ))}

        {/* Main content */}
        <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center rounded-[35px] border border-red-800/25 bg-black/35 px-5 py-10 shadow-[0_0_100px_rgba(130,0,25,0.18)] backdrop-blur-[3px] sm:px-12 sm:py-14">

          {/* Decorative top flowers */}
          <motion.div
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2 }}
            className="mb-5 text-4xl drop-shadow-[0_0_20px_rgba(220,0,40,0.6)]"
          >
            ❧ 🌹 ❧
          </motion.div>

          {/* Glowing heart */}
          <motion.div
            initial={{ opacity: 0, scale: 0.3, rotate: -30 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.2, type: 'spring' }}
            className="mb-7 flex h-20 w-20 items-center justify-center rounded-full border border-red-500/50 bg-gradient-to-br from-red-950 to-black text-red-400 shadow-[0_0_60px_rgba(220,38,38,0.45)]"
          >
            <Heart size={37} fill="currentColor" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="mb-6 flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.45em] text-red-300 sm:text-xs"
          >
            <Sparkles size={15} />
            A little story of us
            <Sparkles size={15} />
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="text-5xl font-bold leading-tight tracking-tight text-white sm:text-7xl md:text-8xl"
          >
            Since The
            <span className="mt-2 block bg-gradient-to-r from-red-300 via-red-500 to-rose-700 bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(220,38,38,0.3)]">
              29th.
            </span>
          </motion.h1>

          {/* Decorative divider */}
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 150, opacity: 1 }}
            transition={{ delay: 1.1, duration: 1 }}
            className="my-8 flex h-px items-center justify-center bg-gradient-to-r from-transparent via-red-500 to-transparent"
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.9 }}
            className="max-w-xl text-base leading-8 text-white/75 sm:text-lg"
          >
            Some stories begin with a simple conversation.
            Ours became something special.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6, duration: 1 }}
            className="mt-8 text-sm font-medium tracking-[0.25em] text-red-300"
          >
            FOR {anniversaryDetails.nickname.toUpperCase()}
          </motion.p>

          {/* Updated date - bigger, without circle or border */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.9, duration: 1 }}
            className="mt-5 text-lg font-semibold tracking-[0.35em] text-red-300 drop-shadow-[0_0_15px_rgba(220,38,38,0.55)] sm:text-xl"
          >
            {anniversaryDetails.dateShort}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.2, duration: 0.8 }}
            className="mt-9"
          >
            <p className="text-sm italic text-white/60">
              Every beautiful story has a beginning...
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 2.5, duration: 1 }}
            className="mt-7 text-3xl drop-shadow-[0_0_15px_rgba(220,0,40,0.6)]"
          >
            🌹 ❤️ 🌹
          </motion.div>

        </div>

        {/* Existing next button and route */}
        <NextButton
          to="/our-story"
          label="Open Our Story"
        />

      </main>
    </PageTransition>
  )
}

export default Welcome
