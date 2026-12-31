
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Heart,
  Sparkles,
  Stars,
  Mail,
  Feather,
} from 'lucide-react'

import PageTransition from '../components/PageTransition'
import NextButton from '../components/NextButton'
import { anniversaryLetter } from '../data/anniversaryContent'

function LoveLetter() {
  const [opened, setOpened] = useState(false)

  return (
    <PageTransition>
      <main className="relative flex h-[100svh] flex-col items-center justify-center overflow-hidden bg-[#080506] px-4 py-5 text-white">

        {/* Background Glow */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-700/15 blur-[140px]" />

        {/* Floating Hearts */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {Array.from({ length: 20 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-red-400/50"
              style={{
                left: `${(i * 37) % 100}%`,
                top: `${(i * 23) % 100}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.15, 0.65, 0.15],
                scale: [0.8, 1.2, 0.8],
              }}
              transition={{
                duration: 3 + (i % 3),
                repeat: Infinity,
                delay: i * 0.2,
              }}
            >
              <Heart size={12 + (i % 3) * 5} fill="currentColor" />
            </motion.div>
          ))}
        </div>

        <AnimatePresence mode="wait">

          {!opened ? (

            /* ENVELOPE SCREEN */
            <motion.div
              key="envelope"
              initial={{ opacity: 0, scale: 0.85, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -30 }}
              transition={{ duration: 0.7 }}
              className="relative z-10 flex w-full max-w-xl flex-col items-center text-center"
            >

              <motion.div
                animate={{ rotate: [0, 8, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="mb-5 text-red-300"
              >
                <Stars size={32} />
              </motion.div>

              <p className="mb-4 text-[10px] uppercase tracking-[0.5em] text-red-300/70 sm:text-xs">
                A Little Something For You
              </p>

              <h1 className="mb-3 font-serif text-4xl sm:text-6xl">
                A Letter From
                <span className="mt-2 block italic text-red-400">
                  My Heart.
                </span>
              </h1>

              <p className="mb-12 mt-3 font-serif text-sm italic text-white/45">
                Someone has a little something to tell you...
              </p>

              {/* 3D ENVELOPE */}
              <motion.button
                type="button"
                onClick={() => setOpened(true)}
                whileHover={{ scale: 1.05, y: -7 }}
                whileTap={{ scale: 0.96 }}
                animate={{ y: [0, -8, 0] }}
                transition={{
                  y: { duration: 3, repeat: Infinity },
                }}
                className="group relative h-48 w-72 cursor-pointer sm:h-56 sm:w-80"
                style={{ perspective: 1000 }}
              >

                {/* Envelope Shadow */}
                <div className="absolute inset-x-5 bottom-[-12px] h-8 rounded-full bg-red-950/70 blur-xl" />

                {/* Envelope Body */}
                <div className="absolute inset-0 overflow-hidden rounded-xl border border-red-300/30 bg-gradient-to-br from-[#791c31] via-[#4c1020] to-[#210810] shadow-[0_15px_60px_rgba(220,38,38,0.25)]">

                  {/* Inner Letter */}
                  <motion.div
                    initial={{ y: 80 }}
                    animate={{ y: opened ? -100 : 45 }}
                    transition={{ duration: 1 }}
                    className="absolute left-[12%] top-3 flex h-[85%] w-[76%] items-center justify-center rounded-md border border-red-200/30 bg-[#f1d9d0] text-[#721b2d]"
                  >
                    <div className="text-center">
                      <Heart size={25} fill="currentColor" className="mx-auto mb-2" />
                      <span className="font-serif text-sm italic">
                        For My Chotuu
                      </span>
                    </div>
                  </motion.div>

                  {/* Envelope Front */}
                  <div
                    className="absolute inset-0 z-20"
                    style={{
                      background: 'linear-gradient(145deg, #71182c, #390c19)',
                      clipPath: 'polygon(0 0, 50% 60%, 100% 0, 100% 100%, 0 100%)',
                    }}
                  />

                  {/* Envelope Flap */}
                  <motion.div
                    className="absolute left-0 top-0 z-30 h-[65%] w-full"
                    style={{
                      background: 'linear-gradient(145deg, #a12d47, #5b1125)',
                      clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                      transformOrigin: 'top center',
                      backfaceVisibility: 'hidden',
                    }}
                    animate={{
                      rotateX: opened ? 180 : 0,
                      zIndex: opened ? 10 : 30,
                    }}
                    transition={{
                      duration: 1,
                      ease: [0.65, 0, 0.35, 1],
                    }}
                  />

                  {/* Heart Seal */}
                  <motion.div
                    animate={{
                      scale: [1, 1.12, 1],
                      opacity: opened ? 0 : 1,
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                    }}
                    className="absolute left-1/2 top-[46%] z-40 -translate-x-1/2 -translate-y-1/2"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-red-200/40 bg-gradient-to-br from-red-400 to-red-800 shadow-[0_0_30px_rgba(248,60,90,0.5)]">
                      <Heart size={22} fill="#ffd0d8" className="text-red-100" />
                    </div>
                  </motion.div>

                  {/* Envelope Border */}
                  <div className="pointer-events-none absolute inset-2 z-50 rounded-lg border border-red-200/15" />

                </div>
              </motion.button>

              <motion.div
                animate={{ opacity: [0.45, 1, 0.45] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="mt-12 flex items-center gap-3 text-[10px] tracking-[0.4em] text-red-300/70"
              >
                <Sparkles size={14} />
                TAP TO OPEN
                <Sparkles size={14} />
              </motion.div>

              <p className="mt-5 font-serif text-xs italic text-white/35">
                Sealed with all my love.
              </p>

            </motion.div>

          ) : (

            /* LETTER SCREEN */
            <motion.div
              key="letter"
              initial={{ opacity: 0, scale: 0.85, y: 70, rotateX: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="relative z-10 flex w-full max-w-3xl flex-col items-center"
            >

              {/* Letter Card */}
              <div className="relative w-full">

                <div className="absolute -inset-[2px] rounded-[28px] bg-gradient-to-br from-red-500/50 via-rose-900/10 to-red-400/40 blur-sm" />

                <div className="relative max-h-[76svh] overflow-y-auto rounded-[26px] border border-red-300/25 bg-gradient-to-br from-[#211014] via-[#15090d] to-[#0d0709] p-5 shadow-[0_0_80px_rgba(220,38,38,0.18)] sm:p-9">

                  {/* Top Decoration */}
                  <div className="mb-6 flex items-center justify-center gap-3">
                    <div className="h-px flex-1 bg-gradient-to-r from-transparent to-red-400/40" />
                    <Sparkles size={19} className="text-red-300" />
                    <span className="text-[9px] tracking-[0.4em] text-red-300 sm:text-xs">
                      A LETTER FOR YOU
                    </span>
                    <Heart size={17} fill="currentColor" className="text-red-400" />
                    <div className="h-px flex-1 bg-gradient-to-l from-transparent to-red-400/40" />
                  </div>

                  {/* Greeting */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="mb-6 text-center"
                  >
                    <Feather size={25} className="mx-auto mb-3 text-red-300/70" />

                    <h2 className="font-serif text-3xl leading-tight text-red-200 sm:text-4xl">
                      {anniversaryLetter.greeting}
                    </h2>

                    <div className="mx-auto mt-4 h-px w-20 bg-red-400/50" />
                  </motion.div>

                  {/* Paragraphs */}
                  <div className="mx-auto max-w-2xl space-y-4 text-center">
                    {anniversaryLetter.paragraphs.map((paragraph, index) => (
                      <motion.p
                        key={index}
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          delay: 0.55 + index * 0.25,
                          duration: 0.7,
                        }}
                        className="font-serif text-sm leading-7 text-white/75 sm:text-base sm:leading-8"
                      >
                        {paragraph}
                      </motion.p>
                    ))}
                  </div>

                  {/* Closing */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2 }}
                    className="mt-7 border-t border-red-300/15 pt-6 text-center"
                  >
                    <p className="font-serif text-sm italic text-white/55 sm:text-base">
                      {anniversaryLetter.closing}
                    </p>

                    <p className="mt-4 font-serif text-2xl italic text-red-300 sm:text-3xl">
                      {anniversaryLetter.signature}
                    </p>

                    <Heart
                      size={19}
                      fill="currentColor"
                      className="mx-auto mt-4 text-red-400"
                    />
                  </motion.div>

                </div>
              </div>

              {/* Separate Next Button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5 }}
                className="mt-4 flex justify-center"
              >
                <NextButton
                  to="/finale"
                  label="One Last Surprise"
                />
              </motion.div>

            </motion.div>

          )}

        </AnimatePresence>

      </main>
    </PageTransition>
  )
}

export default LoveLetter
