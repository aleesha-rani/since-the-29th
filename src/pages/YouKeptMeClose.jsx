
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Heart,
  Sparkles,
  Star,
  Gift,
  ArrowRight,
} from 'lucide-react'

import PageTransition from '../components/PageTransition'

function YouKeptMeClose() {
  const [opened, setOpened] = useState(false)

  const floatingHearts = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    left: `${(i * 17 + 8) % 100}%`,
    top: `${(i * 23 + 5) % 100}%`,
    delay: i * 0.35,
    duration: 5 + (i % 4),
  }))

  return (
    <PageTransition>
      <main className="relative h-[100svh] w-full overflow-hidden bg-[#080304] text-white">

        {/* Background glow */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-[35%] h-[420px] w-[650px] -translate-x-1/2 rounded-full bg-red-950/20 blur-[130px]" />
          <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-red-950/10 blur-[100px]" />

          {floatingHearts.map((heart) => (
            <motion.div
              key={heart.id}
              className="absolute text-red-900/50"
              style={{ left: heart.left, top: heart.top }}
              animate={{
                y: [0, -22, 0],
                opacity: [0.15, 0.65, 0.15],
                rotate: [0, 12, -12, 0],
              }}
              transition={{
                duration: heart.duration,
                delay: heart.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <Heart size={10 + (heart.id % 3) * 5} />
            </motion.div>
          ))}
        </div>

        {/* Main content */}
        <div className="relative z-10 flex h-full w-full flex-col items-center px-5 pt-8 sm:pt-10">

          {/* Heading */}
          <motion.div
            className="w-full text-center"
            initial={{ opacity: 0, y: -25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-red-400/20 bg-red-950/30 px-4 py-1 text-[10px] font-semibold tracking-[0.35em] text-rose-200/90 sm:text-xs">
              <Sparkles size={13} />
              SOMETHING SPECIAL FOR YOU
            </div>

            <h1 className="font-serif text-[clamp(2.8rem,6vw,6rem)] leading-[0.94] tracking-tight">
              A Little Thing,
              <br />
              <span className="italic text-[#f16a79]">
                A Huge Feeling.
              </span>
            </h1>

            <p className="mt-4 text-xs tracking-wide text-white/45 sm:text-sm">
              There's something you did that I never want you to forget.
            </p>
          </motion.div>

          {/* Wallet moved to the marked right-side area */}
          <div className="flex w-full flex-1 items-center justify-center pb-10">
            <AnimatePresence mode="wait">
              {!opened ? (
                <motion.div
                  key="wallet"
                  className="flex w-full flex-col items-center"
                  initial={{ opacity: 0, x: 70, scale: 0.9 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8, y: -25 }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                >
                  <motion.div
                    className="relative flex h-[210px] w-[min(430px,88vw)] flex-col items-center justify-center overflow-hidden rounded-[30px] border border-rose-300/25 bg-gradient-to-br from-[#542027] via-[#2b1015] to-[#16090c] shadow-[0_25px_90px_rgba(180,35,55,0.22)] sm:h-[250px]"
                    animate={{
                      y: [0, -8, 0],
                      boxShadow: [
                        '0 20px 55px rgba(180,35,55,0.15)',
                        '0 25px 80px rgba(220,55,75,0.28)',
                        '0 20px 55px rgba(180,35,55,0.15)',
                      ],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  >
                    <div className="absolute inset-[14px] rounded-[23px] border border-rose-200/10" />

                    <Star className="absolute left-7 top-7 text-rose-200/40" size={22} />
                    <Sparkles className="absolute bottom-7 right-7 text-rose-200/50" size={23} />

                    {/* Wallet side clasp */}
                    <div className="absolute right-0 top-1/2 h-[75px] w-10 -translate-y-1/2 rounded-l-xl border border-rose-200/20 bg-gradient-to-b from-[#a84c58] to-[#64232d] shadow-lg" />

                    <motion.div
                      animate={{ scale: [1, 1.12, 1] }}
                      transition={{ duration: 2.2, repeat: Infinity }}
                    >
                      <Heart
                        size={45}
                        strokeWidth={1.4}
                        className="mb-3 text-rose-300"
                      />
                    </motion.div>

                    <h2 className="font-serif text-3xl italic text-rose-50 sm:text-4xl">
                      Kept Close
                    </h2>

                    <p className="mt-2 text-[9px] tracking-[0.5em] text-rose-100/55 sm:text-[11px]">
                      A LITTLE PIECE OF LOVE
                    </p>

                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.035] to-transparent" />
                  </motion.div>

                  {/* Animated opening button */}
                  <motion.button
                    type="button"
                    onClick={() => setOpened(true)}
                    className="relative mt-5 flex items-center justify-center gap-3 overflow-hidden rounded-full border border-rose-300/40 bg-gradient-to-r from-[#812b3b] via-[#a83b4d] to-[#812b3b] px-7 py-3.5 text-xs font-semibold tracking-[0.2em] text-white shadow-[0_0_25px_rgba(225,65,90,0.3)] sm:px-9 sm:py-4 sm:text-sm"
                    animate={{
                      scale: [1, 1.045, 1],
                      boxShadow: [
                        '0 0 15px rgba(225,65,90,0.25)',
                        '0 0 35px rgba(225,65,90,0.6)',
                        '0 0 15px rgba(225,65,90,0.25)',
                      ],
                    }}
                    transition={{
                      duration: 1.8,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.94 }}
                  >
                    <motion.span
                      animate={{ rotate: [0, -12, 12, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <Gift size={19} />
                    </motion.span>

                    OPEN MY LITTLE SURPRISE

                    <motion.span
                      animate={{ x: [0, 6, 0] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    >
                      <ArrowRight size={19} />
                    </motion.span>

                    <motion.span
                      className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent"
                      animate={{ x: ['-100%', '200%'] }}
                      transition={{
                        duration: 2.5,
                        repeat: Infinity,
                        repeatDelay: 0.7,
                      }}
                    />
                  </motion.button>

                  <motion.p
                    className="mt-3 text-[9px] tracking-[0.35em] text-rose-100/35"
                    animate={{ opacity: [0.35, 0.85, 0.35] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    ✦ A LITTLE SURPRISE IS WAITING ✦
                  </motion.p>
                </motion.div>
              ) : (
                <motion.div
                  key="letter"
                  className="flex w-full max-w-3xl flex-col items-center"
                  initial={{ opacity: 0, y: 35, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.8 }}
                >
                  <motion.h2 className="mb-5 text-center font-serif text-4xl sm:text-5xl">
                    You Kept My Picture.
                  </motion.h2>

                  <div className="flex w-full flex-col items-center gap-5 sm:flex-row sm:items-center sm:gap-8">
                    {/* Your picture */}
                    <motion.div
                      className="w-[155px] shrink-0 rotate-[-4deg] border-[9px] border-white bg-[#f8eeee] p-2 pb-5 shadow-[0_15px_50px_rgba(0,0,0,0.5)] sm:w-[190px]"
                      whileHover={{ rotate: 0, scale: 1.04 }}
                    >
                      <div className="flex aspect-[4/5] items-center justify-center overflow-hidden bg-[#ead7d9]">
                        <img
                          src="/images/love.png"
                          alt="A special picture"
                          className="h-full w-full object-cover"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none'
                          }}
                        />
                        <Heart className="absolute text-rose-400/70" size={35} />
                      </div>
                    </motion.div>

                    {/* Thank you message */}
                    <div className="max-w-xl rounded-2xl border border-rose-200/15 bg-[#2b1015]/75 p-5 shadow-2xl backdrop-blur-md sm:p-7">
                      <div className="mb-3 flex items-center gap-2 text-rose-300">
                        <Heart size={17} />
                        <span className="text-xs tracking-[0.25em]">
                          A LITTLE THANK YOU
                        </span>
                      </div>

                      <h3 className="mb-4 font-serif text-2xl italic text-rose-100 sm:text-3xl">
                        Dear My Chotuu,
                        <br />
                        Thank You For This.
                      </h3>

                      <p className="text-sm leading-7 text-rose-50/75 sm:text-base">
                        You probably thought it was just a little thing, but you have no idea how happy it made me.
                        <br /><br />
                        Knowing that you keep my picture in your wallet, that you carry a little memory of me wherever you go, means more to me than I can explain.
                        <br /><br />
                        Every time I think about this, I feel so special. Thank you for making me feel remembered, appreciated and close to you.
                      </p>

                      <p className="mt-5 font-serif text-lg italic text-[#f17b89]">
                        This little gesture means so much. ❤️
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Footer */}
          <motion.div
            className="absolute bottom-5 left-0 w-full text-center text-[9px] tracking-[0.4em] text-white/30 sm:text-[10px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            MADE WITH A GRATEFUL HEART
          </motion.div>
        </div>
      </main>
    </PageTransition>
  )
}

export default YouKeptMeClose
