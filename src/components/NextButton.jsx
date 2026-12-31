
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

function NextButton({ to, label = 'Continue Our Story' }) {
  const navigate = useNavigate()

  return (
    <motion.button
      type="button"
      onClick={() => navigate(to)}
      whileHover={{
        scale: 1.06,
        boxShadow: '0 0 30px rgba(220,38,38,0.5)',
      }}
      whileTap={{ scale: 0.94 }}
      className="fixed bottom-7 right-6 z-50 flex items-center gap-3 rounded-full border border-red-500/40 bg-gradient-to-r from-red-950 to-red-700 px-6 py-3.5 text-sm font-semibold tracking-wide text-white shadow-[0_0_20px_rgba(220,38,38,0.2)] backdrop-blur-lg transition-all duration-300 hover:border-red-400 max-sm:bottom-5 max-sm:right-4 max-sm:px-5"
    >
      <span>{label}</span>
      <motion.span
        animate={{ x: [0, 5, 0] }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <ArrowRight size={19} />
      </motion.span>
    </motion.button>
  )
}

export default NextButton
