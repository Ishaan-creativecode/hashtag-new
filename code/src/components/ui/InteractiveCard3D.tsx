import React, { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

interface InteractiveCard3DProps {
  children: React.ReactNode
  className?: string
  accentColor?: string
  title?: string
}

export default function InteractiveCard3D({
  children,
  className = '',
  accentColor = '#e5ff00',
  title = 'MODULE.EXE',
}: InteractiveCard3DProps) {
  const cardRef = useRef<HTMLDivElement>(null)

  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const mouseXSpring = useSpring(x, { stiffness: 200, damping: 25 })
  const mouseYSpring = useSpring(y, { stiffness: 200, damping: 25 })

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['5deg', '-5deg'])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-5deg', '5deg'])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    x.set(nx)
    y.set(ny)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative group ${className}`}
      style={{ perspective: '1200px' }}
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="relative w-full h-full"
      >
        <div className="relative z-10 w-full h-full xp-window flex flex-col transition-transform duration-200 group-hover:-translate-y-1">
          {/* Window Titlebar */}
          <div
            className="px-3 py-1.5 border-b-2 border-[#111111] flex items-center justify-between font-retro text-[10px] font-bold"
            style={{ background: accentColor, color: '#111111' }}
          >
            <span className="truncate">{title}</span>
            <div className="flex items-center gap-1 flex-shrink-0">
              <span className="xp-win-ctrl w-4 h-4 text-[9px]">_</span>
              <span className="xp-win-ctrl w-4 h-4 text-[9px]">□</span>
              <span className="xp-win-ctrl xp-win-ctrl-close w-4 h-4 text-[9px]">×</span>
            </div>
          </div>

          {/* Halftone Card Interior */}
          <div className="relative flex-1 bg-[#faf7ee] text-[#111111] halftone-dots-dark">
            <div className="relative z-20 h-full">{children}</div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
