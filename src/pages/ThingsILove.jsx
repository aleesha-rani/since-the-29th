
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Heart,
  Sparkles,
  Crown,
  X,
  Star,
  Flower2,
} from 'lucide-react'

import PageTransition from '../components/PageTransition'
import NextButton from '../components/NextButton'
import { loveCards } from '../data/anniversaryContent'

const items = loveCards.slice(0, 3).map((card, index) => ({
  ...card,
  ...(index === 2
    ? {
        title: 'Your Childish Side',
        description:
          'Your little childish acts, silly moments, and playful side always make me smile. They make even the simplest moments with you feel special.',
      }
    : {}),
}))

const icons = [Heart, Sparkles, Crown]

function Spotlight({ item, index, onClick }) {
  const Icon = icons[index]

  return (
    <motion.button
      type="button"
      onClick={onClick}
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.2, duration: 0.9 }}
      whileHover={{ y: -12, scale: 1.05 }}
      whileTap={{ scale: 0.94 }}
      className="group relative flex min-w-0 flex-col items-center text-center"
    >
      {/* Spotlight beam */}
      <div
        className="pointer-events-none absolute -top-24 left-1/2 h-[280px] w-[220px] -translate-x-1/2 opacity-30 transition duration-500 group-hover:opacity-70"
        style={{
          background:
            'linear-gradient(to bottom, rgba(255,220,150,0.2), rgba(255,40,70,0.08), transparent)',
          clipPath: 'polygon(43% 0, 57% 0, 100% 100%, 0 100%)',
        }}
      />

      {/* Light source */}
      <div className="relative z-10 mb-5 flex h-3 w-3 items-center justify-center rounded-full bg-amber-100 shadow-[0_0_15px_8px_rgba(255,190,100,0.4)]">
        <div className="h-1 w-1 rounded-full bg-white" />
      </div>

      {/* Floating object */}
      <div className="relative z-10 flex h-[115px] w-[115px] items-center justify-center sm:h-[145px] sm:w-[145px]">

        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            duration: 18 + index * 4,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute inset-0 rounded-full border border-red-300/30"
        />

        <motion.div
          animate={{ rotate: -360 }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute inset-[10px] rounded-full border border-dashed border-amber-200/30"
        />

        <motion.div
          animate={{
            scale: [1, 1.12, 1],
            boxShadow: [
              '0 0 20px rgba(255,0,50,0.2)',
              '0 0 55px rgba(255,0,50,0.6)',
              '0 0 20px rgba(255,0,50,0.2)',
            ],
          }}
          transition={{ duration: 3, repeat: Infinity }}
          className="relative flex h-[76px] w-[76px] items-center justify-center rounded-full border border-red-200/60 bg-gradient-to-br from-[#ff6178] via-[#970024] to-[#170006] sm:h-[100px] sm:w-[100px]"
        >
          <div className="absolute inset-2 rounded-full border border-white/20" />

          <Icon
            size={index === 0 ? 43 : 40}
            strokeWidth={1.4}
            fill={index === 0 ? 'rgba(255,220,220,0.35)' : 'none'}
            className="relative z-10 text-white drop-shadow-[0_0_15px_white]"
          />

          <Sparkles
            size={14}
            className="absolute right-1 top-2 text-amber-100"
          />
        </motion.div>

      </div>

      {/* Pedestal */}
      <div className="relative z-10 mt-5 w-full max-w-[210px]">

        <div className="h-2 rounded-full border border-amber-200/60 bg-gradient-to-r from-[#4b111b] via-[#d19a61] to-[#4b111b] shadow-[0_0_18px_rgba(255,170,80,0.35)]" />

        <div className="relative flex min-h-[85px] flex-col items-center justify-center border-x border-red-300/30 bg-gradient-to-b from-[#390a16] via-[#1b060b] to-[#080305] px-2 py-3">

          <p className="text-[9px] tracking-[0.4em] text-amber-200/80">
            ACT {index + 1}
          </p>

          <h2 className="mt-2 font-serif text-sm font-bold text-white sm:text-lg">
            {item.title}
          </h2>

          <p className="mt-2 text-[9px] tracking-[0.25em] text-red-300">
            DISCOVER
          </p>

        </div>

        <div className="h-3 rounded-b-lg border border-red-400/40 bg-gradient-to-b from-[#76142b] to-[#21040b] shadow-[0_5px_20px_rgba(255,0,50,0.3)]" />

      </div>

      <motion.p
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 3, repeat: Infinity }}
        className="mt-4 flex items-center gap-2 text-[9px] tracking-[0.3em] text-red-200"
      >
        <Star size={11} />
        UNLOCK THIS MOMENT
      </motion.p>
    </motion.button>
  )
}

export default function ThingsILove() {
  const [selected, setSelected] = useState(null)

  return (
    <PageTransition>
      <main className="relative h-[100svh] w-full overflow-hidden bg-[#070204] px-3 text-white sm:px-8">

        {/* BACKGROUND */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">

          <div className="absolute left-1/2 top-[45%] h-[550px] w-[850px] -translate-x-1/2 rounded-full bg-red-950/40 blur-[130px]" />

          {/* Theatre ceiling */}
          <div className="absolute left-1/2 top-[-55%] h-[90%] w-[110%] -translate-x-1/2 rounded-[50%] border-b border-red-900/40 bg-gradient-to-b from-[#300710] to-transparent" />

          {/* Curtains */}
          <div className="absolute left-0 top-0 h-full w-[13%] bg-gradient-to-r from-[#170006] via-[#650d22] to-[#180309] shadow-[inset_-15px_0_30px_rgba(0,0,0,0.8)] sm:w-[16%]">
            <div className="absolute right-[20%] h-full w-[12%] bg-gradient-to-r from-[#21030b] to-[#780c26]" />
            <div className="absolute right-0 h-full w-2 bg-gradient-to-b from-amber-700/50 via-red-900 to-amber-700/50" />
          </div>

          <div className="absolute right-0 top-0 h-full w-[13%] bg-gradient-to-l from-[#170006] via-[#650d22] to-[#180309] shadow-[inset_15px_0_30px_rgba(0,0,0,0.8)] sm:w-[16%]">
            <div className="absolute left-[20%] h-full w-[12%] bg-gradient-to-l from-[#21030b] to-[#780c26]" />
            <div className="absolute left-0 h-full w-2 bg-gradient-to-b from-amber-700/50 via-red-900 to-amber-700/50" />
          </div>

          {/* Curtain top decoration */}
          <div className="absolute left-0 right-0 top-0 h-5 border-b border-amber-400/30 bg-gradient-to-b from-[#7b122a] to-[#29050e] shadow-[0_5px_25px_rgba(255,0,50,0.25)]" />

          {/* Golden lights */}
          {[20, 35, 50, 65, 80].map((position) => (
            <motion.div
              key={position}
              animate={{ opacity: [0.3, 0.9, 0.3] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: position / 30,
              }}
              className="absolute top-[12%] h-2 w-2 rounded-full bg-amber-100 shadow-[0_0_20px_8px_rgba(255,180,90,0.25)]"
              style={{ left: `${position}%` }}
            />
          ))}

          {/* Floor */}
          <div className="absolute bottom-0 h-[20%] w-full bg-gradient-to-t from-[#27040e] via-[#110409] to-transparent" />

          <div className="absolute bottom-[8%] h-px w-full bg-gradient-to-r from-transparent via-red-500/60 to-transparent" />

          {/* Floor lights */}
          {[25, 50, 75].map((position) => (
            <div
              key={position}
              className="absolute bottom-0 h-24 w-28 -translate-x-1/2 bg-red-600/10 blur-2xl"
              style={{ left: `${position}%` }}
            />
          ))}

          {/* Floating particles */}
          {Array.from({ length: 28 }).map((_, i) => (
            <motion.span
              key={i}
              className="absolute h-1 w-1 rounded-full bg-red-200"
              style={{
                left: `${(i * 37) % 100}%`,
                top: `${(i * 53) % 100}%`,
                boxShadow: '0 0 8px #ff385c',
              }}
              animate={{
                y: [0, -35, 0],
                opacity: [0.1, 0.9, 0.1],
              }}
              transition={{
                duration: 3 + (i % 4),
                delay: i * 0.3,
                repeat: Infinity,
              }}
            />
          ))}

        </div>

        {/* MAIN CONTENT */}
        <div className="relative z-10 mx-auto flex h-full max-w-6xl flex-col">

          {/* HEADER */}
          <motion.header
            initial={{ opacity: 0, y: -25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="shrink-0 pt-9 text-center sm:pt-12"
          >
            <div className="mb-3 flex items-center justify-center gap-3">
              <Star size={13} className="text-amber-200" />

              <p className="text-[10px] font-bold tracking-[0.5em] text-amber-200 sm:text-xs">
                THE RED VELVET THEATRE
              </p>

              <Star size={13} className="text-amber-200" />
            </div>

            <h1 className="font-serif text-4xl font-bold sm:text-6xl">
              Things I Love
              <span className="mt-1 block font-normal italic text-red-400">
                About You.
              </span>
            </h1>

            <div className="mx-auto mt-4 flex items-center justify-center gap-3">
              <div className="h-px w-12 bg-red-400/60" />
              <Heart size={15} fill="currentColor" className="text-red-400" />
              <div className="h-px w-12 bg-red-400/60" />
            </div>
          </motion.header>

          {/* THE STAGE */}
          <section className="flex min-h-0 flex-1 items-center justify-center">

            <div className="relative w-full max-w-5xl">

              {/* Stage arch */}
              <div className="pointer-events-none absolute -inset-x-3 -top-8 -bottom-5 rounded-t-[50%] border-t border-red-400/30 shadow-[0_-10px_50px_rgba(255,0,50,0.08)] sm:-inset-x-8" />

              {/* Three exhibits */}
              <div className="relative grid grid-cols-3 items-center justify-items-center gap-2 sm:gap-8">

                {items.map((item, index) => (
                  <Spotlight
                    key={item.number}
                    item={item}
                    index={index}
                    onClick={() => setSelected(index)}
                  />
                ))}

              </div>

              {/* Stage floor */}
              <div className="relative mt-5 h-3 rounded-[50%] border border-red-300/40 bg-gradient-to-r from-[#1d050c] via-[#8d1831] to-[#1d050c] shadow-[0_0_35px_rgba(255,0,50,0.3)] sm:mt-7" />

              <p className="mt-5 text-center font-serif text-sm italic tracking-wider text-red-200/80 sm:text-base">
                Three little reasons. Countless feelings.
              </p>

            </div>

          </section>

          {/* FOOTER */}
          <motion.footer
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="shrink-0 pb-20 text-center sm:pb-16"
          >
            <div className="flex items-center justify-center gap-3">
              <div className="h-px w-10 bg-red-500/50" />
              <Heart size={15} fill="currentColor" className="text-red-400" />
              <div className="h-px w-10 bg-red-500/50" />
            </div>

            <p className="mt-2 font-serif text-base italic text-white/90 sm:text-xl">
              "You don't have to be perfect to be special."
            </p>

            <p className="mt-2 text-[9px] tracking-[0.4em] text-red-400">
              SINCE THE 29TH.
            </p>
          </motion.footer>

        </div>

        {/* MESSAGE MODAL */}
        <AnimatePresence>
          {selected !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
              className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 px-5 backdrop-blur-md"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.6, y: 40 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.7 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-lg rounded-3xl border border-red-400/50 bg-gradient-to-br from-[#470b1c] via-[#200711] to-black p-8 text-center shadow-[0_0_80px_rgba(255,0,50,0.35)] sm:p-10"
              >
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close"
                  className="absolute right-4 top-4 rounded-full border border-red-400/30 p-2 text-red-200"
                >
                  <X size={18} />
                </button>

                <Flower2
                  size={32}
                  className="mx-auto mb-5 text-red-300"
                />

                <p className="text-[10px] tracking-[0.4em] text-red-300">
                  A LITTLE REASON
                </p>

                <h2 className="mt-4 font-serif text-3xl font-bold text-white sm:text-4xl">
                  {items[selected].title}
                </h2>

                <div className="mx-auto my-5 h-px w-20 bg-red-400/70" />

                <p className="text-sm leading-8 text-white/90 sm:text-base">
                  {items[selected].description}
                </p>

                <Heart
                  size={22}
                  fill="currentColor"
                  className="mx-auto mt-6 text-red-400"
                />

                <p className="mt-3 text-[9px] tracking-[0.4em] text-red-300">
                  ALWAYS SPECIAL TO ME
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <NextButton
          to="/memories"
          label="Explore Our Memories"
        />

      </main>
    </PageTransition>
  )
}
