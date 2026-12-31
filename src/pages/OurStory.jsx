
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import {
  Heart,
  MessageCircle,
  Sparkles,
  CalendarHeart,
  LockKeyhole,
} from 'lucide-react'

import PageTransition from '../components/PageTransition'

const storyTimeline = [
  {
    number: '01',
    title: 'We Started Talking',
    description:
      'Our story began with little conversations that slowly became a beautiful part of our everyday lives.',
    date: null,
    icon: MessageCircle,
  },
  {
    number: '02',
    title: 'We Became Close Friends',
    description:
      'With every conversation, we became closer, shared our thoughts, and created memories together.',
    date: null,
    icon: Heart,
  },
  {
    number: '03',
    title: 'Our Relationship',
    description:
      'And then those feelings became something more. A beautiful beginning to our journey together.',
    date: '29 July 2026',
    icon: CalendarHeart,
  },
]

function Flower({ className = '', delay = 0, size = 75 }) {
  return (
    <motion.div
      className={`pointer-events-none absolute z-0 select-none ${className}`}
      animate={{
        rotate: [0, 12, -12, 0],
        scale: [1, 1.08, 1],
      }}
      transition={{
        duration: 5,
        repeat: Infinity,
        delay,
        ease: 'easeInOut',
      }}
      style={{ fontSize: size }}
    >
      <span className="block text-red-600 drop-shadow-[0_0_18px_rgba(220,38,38,0.55)]">
        ✿
      </span>
    </motion.div>
  )
}

// Fireworks animation
function Fireworks({ burstKey }) {
  return (
    <motion.div
      key={burstKey}
      className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center"
    >
      {Array.from({ length: 32 }).map((_, i) => {
        const angle = (i * 360) / 32
        const distance = 110 + (i % 4) * 25

        return (
          <motion.span
            key={`${burstKey}-${i}`}
            className="absolute h-2 w-2 rounded-full"
            style={{
              background: i % 3 === 0 ? '#ffdf9e' : '#ff303d',
              boxShadow: '0 0 12px #ff2525, 0 0 25px #ff2525',
            }}
            initial={{
              x: 0,
              y: 0,
              opacity: 1,
              scale: 1,
            }}
            animate={{
              x: Math.cos((angle * Math.PI) / 180) * distance,
              y: Math.sin((angle * Math.PI) / 180) * distance,
              opacity: 0,
              scale: [1, 1.5, 0],
            }}
            transition={{
              duration: 1.4,
              ease: 'easeOut',
            }}
          />
        )
      })}

      <motion.div
        className="absolute h-28 w-28 rounded-full bg-red-500/30 blur-3xl"
        initial={{ scale: 0, opacity: 1 }}
        animate={{ scale: 3, opacity: 0 }}
        transition={{ duration: 1.2 }}
      />
    </motion.div>
  )
}

// Interactive story ball
function StoryBall({ item, onOpen, isOpen }) {
  const [burst, setBurst] = useState(0)
  const Icon = item.icon

  const handleOpen = () => {
    if (isOpen) return

    setBurst((prev) => prev + 1)
    onOpen()
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.5, y: 35 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.8, type: 'spring', bounce: 0.35 }}
      className="relative flex w-full flex-col items-center"
    >
      <div className="relative flex h-[175px] w-full items-center justify-center md:translate-x-6">

        {burst > 0 && <Fireworks burstKey={burst} />}

        <motion.button
          onClick={handleOpen}
          disabled={isOpen}
          whileHover={!isOpen ? { scale: 1.1 } : {}}
          whileTap={!isOpen ? { scale: 0.88 } : {}}
          animate={
            isOpen
              ? {
                  scale: [1, 1.2, 1],
                  rotate: [0, -8, 8, 0],
                }
              : {
                  y: [0, -9, 0],
                }
          }
          transition={
            isOpen
              ? { duration: 0.8 }
              : { duration: 3, repeat: Infinity, ease: 'easeInOut' }
          }
          className="group relative z-20 flex h-[125px] w-[125px] shrink-0 items-center justify-center rounded-full border border-red-400/60 bg-[radial-gradient(circle_at_35%_25%,#ff7777_0%,#a50920_30%,#39030d_72%,#100306_100%)] shadow-[0_0_20px_rgba(255,0,35,0.4),inset_0_0_25px_rgba(255,100,100,0.25)]"
        >
          <span className="absolute inset-2 rounded-full border border-red-200/20" />

          <span className="absolute -inset-3 rounded-full border border-red-500/20 animate-pulse" />

          <span className="flex flex-col items-center gap-1 text-white">
            {isOpen ? (
              <>
                <Heart size={27} fill="currentColor" />
                <span className="text-[10px] font-bold tracking-[0.2em]">
                  OPENED
                </span>
              </>
            ) : (
              <>
                <LockKeyhole size={25} />
                <span className="text-xs font-black tracking-[0.25em]">
                  OPEN
                </span>
              </>
            )}
          </span>
        </motion.button>

        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute -right-1 top-5 z-30 text-red-300"
          >
            <Sparkles size={28} />
          </motion.div>
        )}
      </div>

      <AnimatePresence mode="wait">
        {isOpen && (
          <motion.div
            key={`story-${item.number}`}
            initial={{
              opacity: 0,
              y: 35,
              scale: 0.85,
              filter: 'blur(10px)',
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
              filter: 'blur(0px)',
            }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.8 }}
            className="relative z-20 mt-1 w-full rounded-2xl border border-red-800/60 bg-gradient-to-b from-[#24070c]/95 via-[#160408]/95 to-[#080303]/95 px-4 py-5 text-center shadow-[0_10px_35px_rgba(180,0,25,0.2)] backdrop-blur-xl"
          >
            <div className="mb-3 flex items-center justify-center gap-2">
              <span className="h-px w-8 bg-red-700" />
              <span className="text-[11px] font-semibold tracking-[0.4em] text-red-400">
                {item.number}
              </span>
              <span className="h-px w-8 bg-red-700" />
            </div>

            <div className="flex items-center justify-center gap-2">
              <Icon size={20} className="shrink-0 text-red-400" />

              <h2 className="font-serif text-lg font-bold text-white sm:text-xl">
                {item.title}
              </h2>
            </div>

            <p className="mx-auto mt-3 max-w-[330px] text-sm leading-relaxed text-red-100/90">
              {item.description}
            </p>

            {item.date && (
              <motion.p
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
                className="mt-4 font-serif text-2xl font-bold tracking-wider text-red-300 drop-shadow-[0_0_12px_rgba(255,50,70,0.45)] sm:text-3xl"
              >
                {item.date}
              </motion.p>
            )}

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="mx-auto mt-4 h-px w-24 bg-gradient-to-r from-transparent via-red-500 to-transparent"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function OurStory() {
  const navigate = useNavigate()
  const [openedStories, setOpenedStories] = useState([])

  const openStory = (index) => {
    setOpenedStories((prev) =>
      prev.includes(index) ? prev : [...prev, index]
    )
  }

  return (
    <PageTransition>
      <main className="relative h-[100svh] w-full overflow-hidden bg-[#080303] text-white">

        {/* Background glow */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-950/20 blur-[120px]" />
        </div>

        {/* Decorative flowers */}
        <Flower className="right-[9%] top-[15%]" size={100} />
        <Flower className="left-[44%] top-[43%]" size={90} delay={1} />
        <Flower className="right-[13%] top-[52%]" size={115} delay={2} />
        <Flower className="left-[6%] top-[59%]" size={85} delay={1.5} />
        <Flower className="right-[30%] bottom-[7%]" size={65} delay={2.5} />

        {/* Falling petals */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {Array.from({ length: 18 }).map((_, i) => (
            <motion.span
              key={i}
              className="absolute text-red-500/60"
              style={{
                left: `${(i * 37) % 100}%`,
                top: '-25px',
                fontSize: `${12 + (i % 3) * 5}px`,
              }}
              animate={{
                y: ['0vh', '110vh'],
                x: [0, 25, -20, 10],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: 10 + (i % 5),
                repeat: Infinity,
                delay: i * 0.5,
                ease: 'linear',
              }}
            >
              ❀
            </motion.span>
          ))}
        </div>

        <div className="relative z-10 mx-auto flex h-full w-full max-w-[1450px] flex-col px-5">

          {/* Heading */}
          <motion.header
            initial={{ opacity: 0, y: -25 }}
            animate={{ opacity: 1, y: 0 }}
            className="shrink-0 pt-5 text-center"
          >
            <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.55em] text-red-400">
              Chapter One
            </p>

            <h1 className="font-serif text-4xl font-bold text-white sm:text-5xl">
              How It All Began.
            </h1>

            <p className="mx-auto mt-3 w-full max-w-3xl text-center text-base font-medium leading-relaxed text-red-100/75 sm:text-lg md:text-xl">
              Every story has a beginning. Ours started with conversations that slowly became something special.
            </p>
          </motion.header>

          {/* Interactive Story Balls */}
          <section className="relative mx-auto flex w-full max-w-[1150px] flex-1 items-center justify-center">

            <div className="grid w-full grid-cols-1 items-start gap-3 md:grid-cols-3 md:gap-8 md:translate-x-6">

              {storyTimeline.map((item, index) => (
                <div key={item.number}>
                  {openedStories.includes(index) ||
                  (index === 0 && openedStories.length === 0) ? (
                    <StoryBall
                      item={item}
                      isOpen={openedStories.includes(index)}
                      onOpen={() => openStory(index)}
                    />
                  ) : (
                    openedStories.includes(index - 1) && (
                      <StoryBall
                        item={item}
                        isOpen={false}
                        onOpen={() => openStory(index)}
                      />
                    )
                  )}
                </div>
              ))}

            </div>
          </section>

          {/* Ending */}
          <motion.footer
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="relative z-20 flex shrink-0 flex-col items-center pb-5 pt-2 text-center"
          >
            <Sparkles size={20} className="mb-2 text-red-400" />

            <p className="font-serif text-base italic text-red-100 sm:text-xl">
              "And somehow, all those little conversations became our story."
            </p>

            <p className="mt-2 text-[10px] font-semibold tracking-[0.5em] text-red-500">
              SINCE THE 29TH.
            </p>
          </motion.footer>

        </div>

        {/* Next Page Button */}
        <motion.button
          onClick={() => navigate('/things-i-love')}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.8 }}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.95 }}
          className="absolute bottom-5 right-5 z-40 rounded-full border border-red-400/60 bg-gradient-to-r from-red-950 to-[#4b0711] px-5 py-3 text-[10px] font-bold uppercase tracking-[0.15em] text-white shadow-[0_0_20px_rgba(220,38,38,0.3)] sm:bottom-7 sm:right-9 sm:px-8 sm:py-3 sm:text-xs"
        >
          Discover What I Love ♡
        </motion.button>

      </main>
    </PageTransition>
  )
}
