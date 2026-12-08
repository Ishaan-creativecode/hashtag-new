import { useEffect, useState } from 'react'
import { motion, Variants } from 'framer-motion'
import RetroDesktopBackground from '../visuals/RetroDesktopBackground'

interface PageLoaderProps {
  onComplete: () => void
}

const containerVariants: Variants = {
  initial: { y: 0 },
  exit: {
    y: '-100vh',
    transition: {
      duration: 0.55,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
}

export default function PageLoader({ onComplete }: PageLoaderProps): JSX.Element {
  const [clicked, setClicked] = useState(false)

  useEffect(() => {
    const t1 = setTimeout(() => {
      setClicked(true)
    }, 1250)

    const t2 = setTimeout(() => {
      onComplete()
    }, 2000)

    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [onComplete])

  return (
    <motion.div
      key="loader"
      variants={containerVariants}
      initial={{ y: 0 }}
      exit="exit"
      className="fixed inset-0 z-[100000] flex flex-col items-center justify-center overflow-hidden px-4 select-none bg-[#1e0842]"
    >
      {/* Same dark purple halftone & moving pixel background as the site */}
      <RetroDesktopBackground fixed={false} />

      {/* Center Hashtag Logo */}
      <div className="relative z-20 flex flex-col items-center justify-center">
        <motion.div
          animate={
            clicked
              ? {
                  scale: [1, 0.93, 1.03, 1],
                  boxShadow: [
                    '6px 6px 0px #111111',
                    '2px 2px 0px #111111',
                    '7px 7px 0px #e5ff00',
                    '6px 6px 0px #111111',
                  ],
                }
              : { scale: 1 }
          }
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="relative px-7 py-6 sm:px-10 sm:py-8 rounded-2xl bg-[#2a1252] border-[3px] border-[#111111] shadow-[6px_6px_0_#111111] flex flex-col items-center justify-center"
        >
          <img
            src="/hashtag-logo.png"
            alt="Hashtag"
            className="w-48 sm:w-64 md:w-72 h-auto object-contain drop-shadow-[0_6px_18px_rgba(0,0,0,0.45)]"
          />

          {clicked && (
            <>
              <motion.span
                initial={{ scale: 0.2, opacity: 0.95 }}
                animate={{ scale: 2.1, opacity: 0 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="absolute w-14 h-14 rounded-full border-4 border-[#e5ff00] pointer-events-none"
              />
              <motion.span
                initial={{ scale: 0.2, opacity: 0.85 }}
                animate={{ scale: 1.6, opacity: 0 }}
                transition={{ duration: 0.4, delay: 0.06, ease: 'easeOut' }}
                className="absolute w-12 h-12 rounded-full border-4 border-[#ff2e93] pointer-events-none"
              />
            </>
          )}
        </motion.div>
      </div>

      {/* Normal Small Windows Arrow Cursor moving in ONE smooth continuous flow from bottom-right to center */}
      <motion.div
        initial={{ left: '84vw', top: '86vh', opacity: 0.9, scale: 1 }}
        animate={{
          left: '50vw',
          top: '50vh',
          scale: clicked ? [1, 0.82, 1] : 1,
          opacity: 1,
        }}
        transition={{
          left: { duration: 1.25, ease: [0.22, 0.61, 0.36, 1] },
          top: { duration: 1.25, ease: [0.22, 0.61, 0.36, 1] },
          scale: { duration: 0.22, ease: 'easeOut' },
        }}
        className="fixed z-30 pointer-events-none"
        style={{
          filter: 'drop-shadow(1px 2px 0px rgba(17, 17, 17, 0.6))',
        }}
      >
        <svg
          width="20"
          height="24"
          viewBox="0 0 18 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          shapeRendering="crispEdges"
        >
          <path
            d="M1 1H2V2H3V3H4V4H5V5H6V6H7V7H8V8H9V9H10V10H11V11H12V12H13V13H14V14H15V15H16V16H10V17H11V19H12V21H13V23H11V22H10V20H9V18H8V16H6V17H5V18H4V19H3V20H1V1Z"
            fill="#111111"
          />
          <path
            d="M2 3H3V4H4V5H5V6H6V7H7V8H8V9H9V10H10V11H11V12H12V13H13V14H14V15H8V16H9V18H10V20H11V22H10V20H9V18H8V16H7V15H6V16H5V17H4V18H3V19H2V3Z"
            fill="#FFFFFF"
          />
        </svg>
      </motion.div>
    </motion.div>
  )
}
