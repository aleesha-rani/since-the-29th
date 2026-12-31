
import { motion } from 'framer-motion'

const pageVariants = {
  initial: {
    opacity: 0,
    y: 25,
    scale: 0.98,
    filter: 'blur(8px)',
  },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: 'blur(0px)',
  },
  exit: {
    opacity: 0,
    y: -20,
    scale: 0.98,
    filter: 'blur(8px)',
  },
}

function PageTransition({ children }) {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{
        duration: 0.7,
        ease: 'easeInOut',
      }}
      className="relative min-h-screen w-full"
    >
      {children}
    </motion.div>
  )
}

export default PageTransition
