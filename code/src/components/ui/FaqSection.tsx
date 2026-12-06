import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, Minus } from 'lucide-react'
import { Link } from 'react-router-dom'

interface FaqItem {
  code: string
  category: string
  question: string
  answer: string
  ctaLabel?: string
  ctaTo?: string
}

const FAQS: FaqItem[] = [
  {
    code: 'Q-01',
    category: 'MEMBERSHIP',
    question: 'Who can join The Hashtag Society?',
    answer:
      'Any student at JIMS Greater Noida — whether from B.Tech, BCA, BBA, or any other stream — who loves building projects, designing visuals, competing in hackathons, or organizing campus tech experiences is welcome to join.',
    ctaLabel: 'Meet the Team',
    ctaTo: '/team',
  },
  {
    code: 'Q-02',
    category: 'EXPERIENCE',
    question: 'Do I need prior coding or design experience?',
    answer:
      'Not at all! Beginners and experienced builders both thrive here. Through peer mentorship, hands-on workshops, and team projects, you learn practical development, UI/UX design, content creation, and event leadership from scratch.',
  },
  {
    code: 'Q-03',
    category: 'DOMAINS',
    question: 'Which teams & wings can I contribute to?',
    answer:
      'Hashtag operates across 5 active wings: Technical (web, AI, & competitive coding), Graphics (UI/UX & brand design), Management (operations & event execution), Content (editorial & storytelling), and Social Media (community growth & reels).',
    ctaLabel: 'Explore Wings',
    ctaTo: '/team',
  },
  {
    code: 'Q-04',
    category: 'EVENTS',
    question: 'Are Hashtag workshops and hackathons free to attend?',
    answer:
      'Yes! Most of our campus workshops, speaker sessions, coding sprints, and ideation events like IdeaUtsav and CodeTrek are free or sponsored with partner perks, swags, and verified certificates.',
    ctaLabel: 'Browse Events',
    ctaTo: '/events',
  },
  {
    code: 'Q-05',
    category: 'COLLABORATION',
    question: 'How can I register for events or pitch a collaboration?',
    answer:
      'Watch the Events page and our Instagram (@hashtag.jemtec) for live recruitment and registration drops. Sponsors, clubs, and speakers can also reach out directly via the Contact Us button in the top bar.',
    ctaLabel: 'See Upcoming Events',
    ctaTo: '/events',
  },
]

export default function FaqSection(): JSX.Element {
  const [openIndices, setOpenIndices] = useState<number[]>([0])
  const [minimized, setMinimized] = useState(false)

  const allExpanded = openIndices.length === FAQS.length

  const toggleIndex = (idx: number) => {
    setOpenIndices((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    )
  }

  const toggleExpandAll = () => {
    if (minimized) setMinimized(false)
    setOpenIndices(allExpanded ? [] : FAQS.map((_, i) => i))
  }

  return (
    <section className="section px-4 sm:px-6 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="mb-8 text-center">
          <span className="pill pill-green mb-3 inline-flex">Society Guide</span>
          <h2 className="text-4xl md:text-6xl font-display font-bold text-white drop-shadow-[4px_4px_0_#111]">
            Quick <span className="text-[#e5ff00]">Intel &amp; FAQs</span>
          </h2>
          <p className="text-text-muted mt-3 max-w-xl mx-auto font-body text-sm sm:text-base">
            Everything you need to know about joining, building, and organizing with Hashtag.
          </p>
        </div>

        {/* Retro Terminal / XP FAQ Window */}
        <div className="border-[3px] border-[#111111] shadow-[8px_8px_0_#111111] bg-[#faf7ee] overflow-hidden">
          {/* Dark Top Bar matching reference aesthetic */}
          <div className="bg-[#120826] border-b-[3px] border-[#111111] px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-2.5 h-2.5 bg-[#e5ff00] border border-[#111111] inline-block flex-shrink-0" />
              <span className="font-mono text-xs sm:text-sm font-bold tracking-[0.12em] text-[#e5ff00] uppercase truncate">
                HASHTAG_INTEL.FAQ — SOCIETY GUIDE
              </span>
            </div>

            <div className="flex items-center gap-2.5 ml-auto">
              <button
                type="button"
                onClick={toggleExpandAll}
                className="px-3 py-1 bg-[#1e103b] hover:bg-[#e5ff00] text-[#e5ff00] hover:text-[#111111] border-2 border-[#e5ff00] font-mono text-[11px] font-bold uppercase tracking-wider cursor-pointer transition-colors"
              >
                {allExpanded ? 'COLLAPSE ALL' : 'EXPAND ALL'}
              </button>
              <span className="hidden sm:inline-block font-mono text-[11px] font-bold text-[#e5ff00] tracking-wider uppercase px-2">
                {FAQS.length} ENTRIES
              </span>
              <button
                type="button"
                onClick={() => setMinimized((m) => !m)}
                aria-label={minimized ? 'Restore FAQ panel' : 'Minimize FAQ panel'}
                className="w-6 h-6 bg-[#ece9d8] hover:bg-[#e5ff00] text-[#111111] border-2 border-[#111111] flex items-center justify-center cursor-pointer transition-colors"
              >
                <Minus size={12} strokeWidth={3} />
              </button>
            </div>
          </div>

          {/* Entries */}
          <AnimatePresence initial={false}>
            {!minimized && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="divide-y-[3px] divide-[#111111]"
              >
                {FAQS.map((item, idx) => {
                  const isOpen = openIndices.includes(idx)
                  return (
                    <div
                      key={item.code}
                      className={`transition-colors duration-200 ${
                        isOpen
                          ? 'bg-[#efff6b]'
                          : 'bg-[#faf7ee] hover:bg-[#f2ebd9]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => toggleIndex(idx)}
                        aria-expanded={isOpen}
                        className="w-full px-4 sm:px-7 py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className={`w-3 h-3 rounded-sm border-2 border-[#111111] flex-shrink-0 transition-colors ${
                              isOpen ? 'bg-[#6d28d9]' : 'bg-[#e5ff00]'
                            }`}
                          />
                          <span className="font-mono sm:font-display font-bold text-sm sm:text-base md:text-lg text-[#111111] uppercase tracking-wide leading-snug">
                            {item.question}
                          </span>
                        </div>

                        <span
                          className={`w-7 h-7 sm:w-8 sm:h-8 flex-shrink-0 border-2 border-[#111111] shadow-[2px_2px_0_#111] flex items-center justify-center transition-colors ${
                            isOpen
                              ? 'bg-[#6d28d9] text-[#e5ff00]'
                              : 'bg-white text-[#111111]'
                          }`}
                        >
                          <ChevronDown
                            size={16}
                            strokeWidth={2.8}
                            className={`transition-transform duration-200 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="px-4 sm:px-7 pb-5 sm:pb-6 pt-1">
                              <div className="p-4 sm:p-5 bg-white/95 border-2 border-[#111111] shadow-[4px_4px_0_#111111] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                <div className="space-y-2">
                                  <span className="inline-block px-2 py-0.5 bg-[#6d28d9] text-[#e5ff00] border border-[#111111] font-mono text-[10px] font-bold uppercase tracking-wider">
                                    {item.category}
                                  </span>
                                  <p className="text-[#222222] font-body text-sm sm:text-base leading-relaxed">
                                    {item.answer}
                                  </p>
                                </div>
                                {item.ctaTo && item.ctaLabel && (
                                  <Link
                                    to={item.ctaTo}
                                    className="flex-shrink-0 self-start sm:self-center px-3.5 py-2 bg-[#e5ff00] hover:bg-[#6d28d9] text-[#111111] hover:text-white border-2 border-[#111111] shadow-[2px_2px_0_#111] font-display font-bold text-xs uppercase transition-colors"
                                  >
                                    {item.ctaLabel} ↗
                                  </Link>
                                )}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  )
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
