import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { TEAM } from '../constants/data'
import TeamCard3D, { TeamMember } from '../components/ui/TeamCard3D'

const DEPT_ACCENTS: Record<string, string> = {
  Leadership:         '#e5ff00',
  Technical:          '#06b6d4',
  Graphics:           '#c084fc',
  Management:         '#ff2e93',
  Content:            '#facc15',
  'Social Media':     '#a3e635',
  'Public Relations': '#38bdf8',
  Member:             '#e5ff00',
}

const CORE_ACCENTS = ['#e5ff00', '#ff2e93', '#06b6d4', '#c084fc']

const WING_ORDER = ['Technical', 'Graphics', 'Management', 'Content', 'Social Media', 'Public Relations']

function useResponsiveLayout() {
  const [bp, setBp] = useState<'mobile' | 'tablet' | 'desktop'>('desktop')

  useEffect(() => {
    const check = () => {
      const w = window.innerWidth
      if (w < 640) setBp('mobile')
      else if (w < 1024) setBp('tablet')
      else setBp('desktop')
    }
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  return bp
}

interface FlowNode {
  id: string
  member: TeamMember
  y: number
  colPercent: number
}

export default function Team(): JSX.Element {
  // ── Part 1: HASHTAG CORE (President, Vice President, Treasurer, Secretary) ──
  const leaders = TEAM.filter((m) => m.department === 'Leadership')
  const findLeader = (keyword: string) =>
    leaders.find((m) => m.title.toLowerCase().includes(keyword))

  const coreMembers = [
    findLeader('president') && !findLeader('president')?.title.toLowerCase().includes('vice')
      ? findLeader('president')!
      : leaders[0],
    findLeader('vice'),
    findLeader('treasurer'),
    findLeader('secretary'),
  ].filter((m): m is (typeof TEAM)[number] => Boolean(m))

  // ── Part 2: HASHTAG CREW (Head + Co-Head pairs with gaps -> Members) ──
  const bp = useResponsiveLayout()
  const isMobile = bp === 'mobile'
  const isTablet = bp === 'tablet'

  const wingPairs = WING_ORDER.map((dept) =>
    TEAM.filter((m) => m.department === dept)
  ).filter((pair) => pair.length > 0)

  const generalMembers = TEAM.filter((m) => m.department === 'Member')

  const flowNodes: FlowNode[] = []
  let currentY = isMobile ? 160 : 200

  // Place each Wing's Head & Co-Head side-by-side (with a clean wavy gap between wings)
  wingPairs.forEach((pair, pairIdx) => {
    if (isMobile) {
      pair.forEach((member, idx) => {
        flowNodes.push({
          id: member.id || member.name,
          member,
          y: currentY + idx * 290,
          colPercent: idx % 2 === 0 ? 48 : 52,
        })
      })
      currentY += pair.length * 290 + 130
    } else {
      // Alternate pair horizontal bias left / right for an organic wavy flow
      const pairShift = isTablet ? 0 : pairIdx % 2 === 0 ? -7 : 7
      const spread = isTablet ? 24 : 18
      const baseLeft = 50 + pairShift - spread
      const baseRight = 50 + pairShift + spread

      pair.forEach((member, idx) => {
        const colPercent = pair.length === 1 ? 50 + pairShift : idx === 0 ? baseLeft : baseRight
        const yStagger = idx === 0 ? -16 : 16
        flowNodes.push({
          id: member.id || member.name,
          member,
          y: currentY + yStagger,
          colPercent,
        })
      })
      currentY += 490 // Generous gap between one wing's Head/Co-Head and the next
    }
  })

  // Extra breathing gap before General Members stream
  currentY += isMobile ? 40 : 40
  const memberCols = isMobile ? 1 : isTablet ? 2 : 4
  const MEMBER_ROW_GAP = isMobile ? 310 : 425
  let direction: 'ltr' | 'rtl' = 'ltr'

  for (let i = 0; i < generalMembers.length; i += memberCols) {
    const chunk = generalMembers.slice(i, i + memberCols)
    chunk.forEach((member, chunkIdx) => {
      const colWidth = 100 / memberCols
      const chunkTotalWidth = chunk.length * colWidth
      const offsetX = (100 - chunkTotalWidth) / 2
      const visualColIndex = direction === 'ltr' ? chunkIdx : chunk.length - 1 - chunkIdx
      const colPercent = offsetX + visualColIndex * colWidth + colWidth / 2
      const waveOffset = isMobile ? 0 : Math.sin(visualColIndex * 1.4 + i) * 34

      flowNodes.push({
        id: member.id || member.name,
        member,
        y: currentY + waveOffset,
        colPercent,
      })
    })
    currentY += MEMBER_ROW_GAP
    direction = direction === 'ltr' ? 'rtl' : 'ltr'
  }

  const stripEndY = currentY - (isMobile ? 110 : 210) + 170
  const totalHeight = stripEndY + 190
  const VIEWBOX_WIDTH = 1000

  let svgPath = 'M 500 0'
  let prevX = 500
  let prevY = 0

  flowNodes.forEach((node) => {
    const y = node.y
    const x = node.colPercent * 10
    const midY = prevY + (y - prevY) / 2
    const cx1 = prevX + (x > prevX ? 70 : -70)
    const cx2 = x + (x > prevX ? -70 : 70)
    svgPath += ` C ${cx1} ${midY}, ${cx2} ${midY}, ${x} ${y}`
    prevX = x
    prevY = y
  })
  svgPath += ` C ${prevX} ${prevY + 75}, 500 ${stripEndY - 75}, 500 ${stripEndY}`

  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 55, damping: 20 })

  return (
    <div className="min-h-screen pt-28 pb-20 px-4 sm:px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        {/* ══════════════════════════════════════════════════════════
            PART 1: HASHTAG CORE (Horizontal Staggered Wavy Row — Like Image 1)
           ══════════════════════════════════════════════════════════ */}
        <section className="mb-24">
          <div className="mb-12 px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
            >
              <span className="pill pill-green inline-flex mb-5">Executive Command</span>
              <h1 className="text-4xl sm:text-5xl md:text-7xl font-display font-bold leading-tight text-white drop-shadow-[4px_4px_0_#111] uppercase">
                Hashtag <span className="text-[#e5ff00]">Core</span>
              </h1>
              <p className="text-text-muted max-w-xl mx-auto mt-4 text-base md:text-lg font-body leading-relaxed">
                The core leadership steering Hashtag — President, Vice President, Treasurer, and Secretary.
              </p>
            </motion.div>
          </div>

          <div className="relative py-6">
            {/* Wavy SVG Flowstrip weaving horizontally behind Core cards (like Reference Image) */}
            <svg
              className="hidden lg:block absolute inset-x-0 top-1/2 -translate-y-1/2 w-full h-40 pointer-events-none z-0 overflow-visible"
              viewBox="0 0 1200 140"
              preserveAspectRatio="none"
            >
              <path
                d="M 40 50 C 190 15, 290 105, 430 95 C 570 85, 650 25, 790 48 C 930 70, 1030 110, 1160 55"
                fill="none"
                stroke="#111111"
                strokeWidth="12"
                strokeLinecap="round"
              />
              <path
                d="M 40 50 C 190 15, 290 105, 430 95 C 570 85, 650 25, 790 48 C 930 70, 1030 110, 1160 55"
                fill="none"
                stroke="#e5ff00"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <path
                d="M 40 50 C 190 15, 290 105, 430 95 C 570 85, 650 25, 790 48 C 930 70, 1030 110, 1160 55"
                fill="none"
                stroke="#ff2e93"
                strokeWidth="2.5"
                strokeDasharray="12 10"
                strokeLinecap="round"
              />
            </svg>

            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-start">
              {coreMembers.map((leader, idx) => {
                const accent = CORE_ACCENTS[idx % CORE_ACCENTS.length]
                const waveStagger = idx % 2 === 0 ? 'lg:-translate-y-4' : 'lg:translate-y-6'
                return (
                  <div key={leader.id || leader.name} className={`flex flex-col items-center ${waveStagger}`}>
                    <span
                      className="mb-2.5 px-3.5 py-1 border-2 border-[#111111] shadow-[3px_3px_0_#111] font-mono text-[11px] font-bold text-[#111111] uppercase tracking-wider"
                      style={{ background: accent }}
                    >
                      {leader.title}
                    </span>
                    <div className="w-full max-w-[300px]">
                      <TeamCard3D member={leader} accentColor={accent} />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════
            PART 2: HASHTAG CREW (Heads & Co-Heads Paired + Wavy Flow)
           ══════════════════════════════════════════════════════════ */}
        <section>
          <div className="text-center mb-10 px-4">
            <span className="pill pill-violet inline-flex mb-4">The Crew</span>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-display font-bold text-white drop-shadow-[4px_4px_0_#111] uppercase">
              Hashtag <span className="text-[#e5ff00]">Crew</span>
            </h2>
            <p className="text-text-muted mt-3 max-w-xl mx-auto font-body text-sm sm:text-base">
              Heads &amp; Co-Heads paired side-by-side flowing down into our society builders — hover or tap any card to flip.
            </p>
          </div>

          <div
            ref={containerRef}
            className="relative w-full mx-auto"
            style={{ height: `${totalHeight}px` }}
          >
            {/* Wavy SVG Connector Strip */}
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
                  stroke="rgba(255,255,255,0.14)"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                <motion.path
                  d={svgPath}
                  fill="none"
                  stroke="#e5ff00"
                  strokeWidth="12"
                  strokeOpacity="0.24"
                  strokeLinecap="round"
                  style={{ pathLength: smoothProgress }}
                />
                <motion.path
                  d={svgPath}
                  fill="none"
                  stroke="#e5ff00"
                  strokeWidth="4"
                  strokeLinecap="round"
                  style={{ pathLength: smoothProgress }}
                />
              </svg>
            </div>

            {/* Flow Nodes */}
            {flowNodes.map((node) => {
              const accentColor =
                (node.member.department && DEPT_ACCENTS[node.member.department]) || '#e5ff00'
              return (
                <div
                  key={node.id}
                  className="absolute z-10 w-full px-3 sm:px-4"
                  style={{
                    top: `${node.y}px`,
                    left: `${node.colPercent}%`,
                    transform: 'translate(-50%, -50%)',
                    maxWidth: isMobile ? '290px' : '305px',
                  }}
                >
                  <TeamCard3D member={node.member} accentColor={accentColor} />
                </div>
              )
            })}

            {/* Light Hashtag Logo anchored cleanly at the end of the wavy strip */}
            <div
              className="absolute z-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
              style={{ top: `${stripEndY - 8}px` }}
            >
              <div className="w-4 h-4 rounded-full bg-[#e5ff00] border-[3px] border-[#111111] shadow-[0_0_16px_rgba(229,255,0,0.85)]" />
              <div className="px-6 py-4 rounded-xl bg-[#160a2e]/85 border-[3px] border-[#e5ff00] shadow-[6px_6px_0_#111111] backdrop-blur-sm">
                <img
                  src="/hashtag-logo.png"
                  alt="Hashtag — Technical Society of JEMTEC"
                  className="h-20 sm:h-24 w-auto object-contain drop-shadow-[0_4px_10px_rgba(0,0,0,0.5)]"
                />
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
