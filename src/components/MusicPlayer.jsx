
import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Music2, Pause, Play } from 'lucide-react'

function MusicPlayer() {
  const [playing, setPlaying] = useState(false)
  const audioRef = useRef(null)

  const toggleMusic = async () => {
    if (!audioRef.current) return

    if (playing) {
      audioRef.current.pause()
      setPlaying(false)
    } else {
      try {
        await audioRef.current.play()
        setPlaying(true)
      } catch (error) {
        console.error('Music could not play:', error)
      }
    }
  }

  useEffect(() => {
    const audio = audioRef.current

    const handleEnded = () => setPlaying(false)

    audio?.addEventListener('ended', handleEnded)

    return () => {
      audio?.removeEventListener('ended', handleEnded)
    }
  }, [])

  return (
    <>
      <audio
        ref={audioRef}
        src="/music/anniversary.mp3"
        loop
      />

      <motion.button
        type="button"
        onClick={toggleMusic}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-7 left-6 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-red-500/40 bg-red-950/80 text-red-200 shadow-[0_0_20px_rgba(220,38,38,0.2)] backdrop-blur-xl max-sm:bottom-5 max-sm:left-4"
        aria-label={playing ? 'Pause music' : 'Play music'}
      >
        {playing ? (
          <Pause size={19} />
        ) : (
          <Play size={19} />
        )}
      </motion.button>
    </>
  )
}

export default MusicPlayer
