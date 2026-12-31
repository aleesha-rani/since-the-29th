
import { motion } from 'framer-motion'

const particles = Array.from({ length: 45 }, (_, i) => ({
  id: i,
  left: `${(i * 37) % 100}%`,
  top: `${(i * 53) % 100}%`,
  duration: 4 + (i % 5),
  delay: (i % 7) * 0.4,
  size: 2 + (i % 3),
}))

function StarBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[#080507] pointer-events-none">

      {/* Crimson Glow */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-red-900/20 blur-[150px]" />

      <div className="absolute bottom-[-200px] left-[-150px] w-[450px] h-[450px] rounded-full bg-red-950/40 blur-[140px]" />

      <div className="absolute top-1/2 right-[-200px] w-[400px] h-[400px] rounded-full bg-rose-950/20 blur-[130px]" />

      {/* Floating Stars */}
      {particles.map((particle) => (
        <motion.span
          key={particle.id}
          className="absolute rounded-full bg-red-400"
          style={{
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size,
            boxShadow: '0 0 10px 2px rgba(239,68,68,0.6)',
          }}
          animate={{
            y: [0, -35, 0],
            opacity: [0.15, 0.9, 0.15],
            scale: [0.8, 1.5, 0.8],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/60" />

    </div>
  )
}

export default StarBackground
