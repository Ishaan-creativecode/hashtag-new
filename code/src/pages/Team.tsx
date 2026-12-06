import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { TEAM, DEPARTMENTS } from '../constants/data'
import TeamCard3D, { TeamMember } from '../components/ui/TeamCard3D'

const DEPT_ACCENTS: Record<string, { color: string }> = {
  Leadership:     { color: '#e5ff00' },
  Technical:      { color: '#06b6d4' },
  Graphics:       { color: '#c084fc' },
  Management:     { color: '#ff2e93' },
  Content:        { color: '#facc15' },
  Social:         { color: '#a3e635' },
  'Social Media': { color: '#a3e635' },
  Member:         { color: '#ffffff' },
}

function useResponsiveColumns() {
  const [cols, setCols] = useState(4)

  useEffect(() => {
    const check = () => {
      const w = window.innerWidth
      if (w < 640) setCols(1)
      else if (w < 1024) setCols(2)
      else if (w < 1280) setCols(3)
      else setCols(4)
    }
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  return cols
}

type NodeType = 'header' | 'member'
interface TimelineNode {
  type: NodeType
  id: string
  data: string | TeamMember
  dept: string
  y: number
  colPercent: number
}

export default function Team(): JSX.Element {
  const cols = useResponsiveColumns()
  const activeDepartments = DEPARTMENTS.filter((d) => d !== 'All')

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 640
  const DEPARTMENT_GAP = isMobile ? 310 : 500
  const HEADER_TO_CARDS_GAP = isMobile ? 210 : 280
  const ROW_HEIGHT = isMobile ? 350 : 440

  const timelineNodes: TimelineNode[] = []
  let currentY = 0

  activeDepartments.forEach((dept, index) => {
    const members = TEAM.filter((m) => m.department === dept)
    if (members.length === 0) return

    currentY += index === 0 ? 150 : DEPARTMENT_GAP

    timelineNodes.push({
      type: 'header',
      id: `header-${dept}`,
      data: dept,
      dept,
      y: currentY,
      colPercent: 50,
    })

    let direction: 'ltr' | 'rtl' = 'ltr'

    for (let i = 0; i < members.length; i += cols) {
      currentY += i === 0 ? HEADER_TO_CARDS_GAP : ROW_HEIGHT

      const chunk = members.slice(i, i + cols)

      chunk.forEach((m, chunkIdx) => {
        const colWidth = 100 / cols
        const chunkTotalWidth = chunk.length * colWidth
        const offsetX = (100 - chunkTotalWidth) / 2

        const visualColIndex = direction === 'ltr' ? chunkIdx : chunk.length - 1 - chunkIdx
        const colPercent = offsetX + visualColIndex * colWidth + colWidth / 2

        const staggerAmount = 50
        const yOffset = visualColIndex % 2 === 0 ? -staggerAmount : staggerAmount

        timelineNodes.push({
          type: 'member',
          id: m.id || m.name,
          data: m,
          dept,
          y: currentY + yOffset,
          colPercent,
        })
      })

      direction = direction === 'ltr' ? 'rtl' : 'ltr'
    }
  })

  const totalHeight = currentY + ROW_HEIGHT / 2
  const VIEWBOX_WIDTH = 1000

  let svgPath = `M 500 0`
  let prevX = 500
  let prevY = 0

  timelineNodes.forEach((node) => {
    const y = node.y
    const x = node.colPercent * 10
    const midY = prevY + (y - prevY) / 2
    svgPath += ` C ${prevX} ${midY}, ${x} ${midY}, ${x} ${y}`
    prevX = x
    prevY = y
  })
  svgPath += ` L ${prevX} ${totalHeight}`

  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 50, damping: 20 })

  return (
    <div className="min-h-screen pt-28 pb-24 px-4 sm:px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        {/* ── Header ─────────────────────────────────────────── */}
        <div className="mb-12 px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <span className="pill pill-green inline-flex mb-6">The Crew</span>
            <div className="flex flex-col gap-5 items-center">
              <h1 className="text-4xl sm:text-5xl md:text-7xl font-display font-bold leading-tight text-white drop-shadow-[4px_4px_0_#111]">
                People Who<br />
                <span className="text-[#e5ff00]">Make It Happen</span>
              </h1>
              <p className="text-text-muted max-w-md text-base md:text-lg font-body leading-relaxed">
                Explore the Hashtag directory. Every member powers Hashtag with code, design, and creativity.
              </p>
            </div>
          </motion.div>
        </div>

        {/* ── Snake Grid Area ────────────────────────────── */}
        <div
          ref={containerRef}
          className="relative w-full mx-auto"
          style={{ height: `${totalHeight}px` }}
        >
          {/* Background SVGs */}
          <div className="absolute inset-0 pointer-events-none z-0">
            <svg
              width="100%"
              height="100%"
              viewBox={`0 0 ${VIEWBOX_WIDTH} ${totalHeight}`}
              preserveAspectRatio="none"
              className="overflow-visible"
            >
              <path
                d={svgPath}
                fill="none"
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="4"
              />
              <motion.path
                d={svgPath}
                fill="none"
                stroke="#e5ff00"
                strokeWidth="12"
                strokeOpacity="0.22"
                style={{ pathLength: smoothProgress }}
              />
              <motion.path
                d={svgPath}
                fill="none"
                stroke="#e5ff00"
                strokeWidth="3.5"
                style={{ pathLength: smoothProgress }}
              />
            </svg>
          </div>

          {/* Placed Nodes */}
          {timelineNodes.map((node) => {
            const accentColor = DEPT_ACCENTS[node.dept]?.color ?? '#e5ff00'

            return (
              <div
                key={node.id}
                className="absolute z-10 w-full px-4"
                style={{
                  top: `${node.y}px`,
                  left: `${node.colPercent}%`,
                  transform: 'translate(-50%, -50%)',
                  maxWidth: cols === 1 ? '290px' : '320px',
                }}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.88 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  {node.type === 'header' ? (
                    <div className="flex flex-col items-center justify-center text-center">
                      <div
                        className="w-4 h-4 border-2 border-[#111111] mb-3 relative z-20"
                        style={{ background: accentColor }}
                      />
                      {/* Retro Folder Tab Header (inspired by photos/) */}
                      <div className="inline-block bg-[#faf7ee] border-[3px] border-[#111111] shadow-pixel overflow-hidden">
                        <div
                          className="h-2 border-b-2 border-[#111111]"
                          style={{ background: accentColor }}
                        />
                        <h2 className="text-base sm:text-xl md:text-2xl font-retro uppercase tracking-[0.15em] font-bold text-[#111111] px-5 py-2.5">
                          {node.data as string}
                        </h2>
                      </div>
                    </div>
                  ) : (
                    <div className="relative group w-full">
                      <div className="team-spotlight-card h-full w-full">
                        <TeamCard3D
                          member={node.data as TeamMember}
                          accentColor={accentColor}
                        />
                      </div>
                    </div>
                  )}
                </motion.div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
