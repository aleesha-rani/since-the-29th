
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Heart,
  Camera,
  Sparkles,
  X,
  Crown,
  Expand,
} from 'lucide-react'

import PageTransition from '../components/PageTransition'
import NextButton from '../components/NextButton'

const photos = [
  {
    src: '/images/black.png',
    number: '01',
    outfit: 'THE KANDURA EDIT',
    caption: 'A touch of royalty, a whole lot of charm.',
  },
  {
    src: '/images/white.png',
    number: '02',
    outfit: 'THE CLASSIC EDIT',
    caption: 'Simple, classy, and effortlessly unforgettable.',
  },
  {
    src: '/images/lather.png',
    number: '03',
    outfit: 'THE LEATHER EDIT',
    caption: 'A little attitude, a whole lot of charm.',
  },
  {
    src: '/images/name.png',
    number: '04',
    outfit: 'MY FAVOURITE EDIT',
    caption: 'Every version of you is my favourite.',
  },
]

function PhotoFrame({ photo, index, onClick }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      initial={{ opacity: 0, y: 35, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, delay: index * 0.15 }}
      whileHover={{ y: -8, scale: 1.025 }}
      whileTap={{ scale: 0.97 }}
      className="group relative flex h-full min-h-0 w-full flex-col bg-gradient-to-br from-[#c49a64] via-[#5c2630] to-[#16070c] p-[2px] shadow-[0_12px_35px_rgba(0,0,0,0.6)]"
    >
      {/* Outer frame */}
      <div className="relative flex min-h-0 flex-1 flex-col border border-[#d8b77c]/50 bg-[#100609] p-1.5 sm:p-2">

        {/* Top details */}
        <div className="flex shrink-0 items-center justify-between px-1 pb-1.5 sm:px-2 sm:pb-2">
          <span className="font-serif text-[9px] tracking-[0.3em] text-[#e4c28c] sm:text-xs">
            NO. {photo.number}
          </span>

          <Crown
            size={13}
            className="text-[#d8b77c]"
          />

          <span className="text-[8px] tracking-[0.2em] text-red-200/70 sm:text-[9px]">
            THE 29TH
          </span>
        </div>

        {/* Photo area */}
        <div className="relative min-h-0 flex-1 overflow-hidden border border-[#d8b77c]/40 bg-[#250710]">

          <img
            src={photo.src}
            alt={`Chotuu ${photo.outfit}`}
            className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-1000 group-hover:scale-110"
            onError={(e) => {
              e.currentTarget.style.display = 'none'
            }}
          />

          {/* Cinematic overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/20" />

          {/* Glass highlight */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-[20%] bg-gradient-to-r from-white/[0.10] to-transparent" />

          {/* Corner decorations */}
          <div className="absolute left-2 top-2 h-5 w-5 border-l border-t border-[#f0d5a0]/80" />
          <div className="absolute right-2 top-2 h-5 w-5 border-r border-t border-[#f0d5a0]/80" />
          <div className="absolute bottom-2 left-2 h-5 w-5 border-b border-l border-[#f0d5a0]/80" />
          <div className="absolute bottom-2 right-2 h-5 w-5 border-b border-r border-[#f0d5a0]/80" />

          {/* Outfit title */}
          <div className="absolute bottom-0 left-0 right-0 p-2 sm:p-3">

            <p className="text-[8px] font-semibold tracking-[0.25em] text-[#e9c58d] sm:text-[10px]">
              {photo.outfit}
            </p>

            <p className="mt-1 font-serif text-[11px] italic leading-relaxed text-white sm:text-sm">
              {photo.caption}
            </p>

          </div>

          {/* Expand icon */}
          <div className="absolute right-3 top-3 rounded-full border border-white/30 bg-black/40 p-1.5 text-white opacity-0 backdrop-blur-sm transition duration-300 group-hover:opacity-100">
            <Expand size={14} />
          </div>

        </div>

        {/* Bottom frame */}
        <div className="flex shrink-0 items-center justify-center gap-2 pt-1.5 sm:pt-2">
          <div className="h-px flex-1 bg-[#d8b77c]/40" />
          <Heart
            size={11}
            fill="currentColor"
            className="text-[#d8b77c]"
          />
          <div className="h-px flex-1 bg-[#d8b77c]/40" />
        </div>

      </div>
    </motion.button>
  )
}

export default function Memories() {
  const [selected, setSelected] = useState(null)

  return (
    <PageTransition>
      <main className="relative h-[100svh] w-full overflow-hidden bg-[#080304] px-3 text-white sm:px-8">

        {/* BACKGROUND */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">

          <div className="absolute left-1/2 top-1/2 h-[550px] w-[550px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-900/25 blur-[130px]" />

          <div className="absolute left-1/2 top-1/2 h-[85%] w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-red-500/[0.08]" />

          {/* Moving lights */}
          {[15, 35, 65, 85].map((position, i) => (
            <motion.div
              key={position}
              animate={{
                opacity: [0.15, 0.65, 0.15],
                scale: [0.8, 1.3, 0.8],
              }}
              transition={{
                duration: 4,
                delay: i,
                repeat: Infinity,
              }}
              className="absolute top-[20%] h-2 w-2 rounded-full bg-red-300 shadow-[0_0_25px_8px_rgba(255,0,60,0.25)]"
              style={{ left: `${position}%` }}
            />
          ))}

          {/* Particles */}
          {Array.from({ length: 25 }).map((_, i) => (
            <motion.span
              key={i}
              className="absolute h-1 w-1 rounded-full bg-red-300"
              style={{
                left: `${(i * 41) % 100}%`,
                top: `${(i * 57) % 100}%`,
              }}
              animate={{
                y: [0, -25, 0],
                opacity: [0.1, 0.8, 0.1],
              }}
              transition={{
                duration: 4 + (i % 3),
                delay: i * 0.3,
                repeat: Infinity,
              }}
            />
          ))}

          <div className="absolute left-0 top-0 h-24 w-24 border-l border-t border-[#d8b77c]/30" />

          <div className="absolute bottom-0 right-0 h-24 w-24 border-b border-r border-[#d8b77c]/30" />

        </div>

        {/* CONTENT */}
        <div className="relative z-10 mx-auto flex h-full max-w-[1250px] flex-col">

          {/* HEADING */}
          <motion.header
            initial={{ opacity: 0, y: -25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="shrink-0 pt-5 text-center sm:pt-7"
          >

            <div className="flex items-center justify-center gap-3">
              <div className="h-px w-10 bg-[#d8b77c]/60" />

              <Camera size={15} className="text-[#d8b77c]" />

              <p className="text-[9px] font-semibold tracking-[0.5em] text-[#e5c18c] sm:text-xs">
                A PORTRAIT COLLECTION
              </p>

              <Camera size={15} className="text-[#d8b77c]" />

              <div className="h-px w-10 bg-[#d8b77c]/60" />
            </div>

            <h1 className="mt-2 font-serif text-4xl font-bold sm:text-6xl">
              Just
              <span className="ml-3 font-normal italic text-red-400">
                Chotuu.
              </span>
            </h1>

            <div className="mt-2 flex items-center justify-center gap-3">
              <div className="h-px w-12 bg-red-500/50" />

              <Sparkles size={14} className="text-[#d8b77c]" />

              <div className="h-px w-12 bg-red-500/50" />
            </div>

          </motion.header>

          {/* PHOTO GALLERY */}
          <section className="flex min-h-0 flex-1 items-center justify-center py-3">

            <div className="grid h-full max-h-[510px] w-full max-w-[1120px] grid-cols-2 grid-rows-2 gap-2 sm:grid-cols-4 sm:grid-rows-1 sm:gap-5">

              {photos.map((photo, index) => (
                <PhotoFrame
                  key={photo.number}
                  photo={photo}
                  index={index}
                  onClick={() => setSelected(index)}
                />
              ))}

            </div>

          </section>

          {/* FOOTER */}
          <motion.footer
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="shrink-0 pb-16 text-center sm:pb-14"
          >

            <p className="font-serif text-sm italic text-[#e8cba9] sm:text-lg">
              "My favourite view, in every frame."
            </p>

            <p className="mt-2 text-[8px] tracking-[0.4em] text-red-400 sm:text-[9px]">
              A LITTLE COLLECTION OF YOU.
            </p>

          </motion.footer>

        </div>

        {/* FULL PHOTO VIEW */}
        <AnimatePresence>
          {selected !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
              className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 px-5 py-8 backdrop-blur-lg"
            >

              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-lg border border-[#d8b77c]/70 bg-[#16070c] p-3 shadow-[0_0_70px_rgba(255,0,50,0.3)]"
              >

                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close photo"
                  className="absolute right-5 top-5 z-20 rounded-full border border-white/40 bg-black/60 p-2 text-white"
                >
                  <X size={19} />
                </button>

                <img
                  src={photos[selected].src}
                  alt="Chotuu"
                  className="max-h-[65svh] w-full bg-black object-contain"
                />

                <div className="py-4 text-center">
                  <p className="text-[9px] tracking-[0.4em] text-[#d8b77c]">
                    {photos[selected].outfit}
                  </p>

                  <p className="mt-2 font-serif text-base italic text-white sm:text-lg">
                    {photos[selected].caption}
                  </p>

                  <Heart
                    size={18}
                    fill="currentColor"
                    className="mx-auto mt-3 text-red-400"
                  />
                </div>

              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <NextButton
          to="/love-letter"
          label="Read My Letter"
        />

      </main>
    </PageTransition>
  )
}
