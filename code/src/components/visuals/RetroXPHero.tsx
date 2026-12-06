import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

interface RetroXPHeroProps {
  revealed: boolean
}

export default function RetroXPHero({ revealed }: RetroXPHeroProps): JSX.Element {
  return (
    <div className="relative w-full flex-1 flex items-start overflow-hidden bg-transparent">
      {/* Organic Yellow Paint-Brush Splash matching reference image (top-left anchored, smooth brush edge) */}
      <svg
        className="hidden lg:block absolute top-0 left-0 w-[64%] h-[94%] pointer-events-none z-0"
        viewBox="0 0 1000 620"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d="M0 0 H520 C560 8, 610 18, 670 14 C720 10, 760 28, 792 48 C812 60, 822 72, 804 82 C832 90, 858 104, 838 118 C862 132, 845 148, 820 156 C848 168, 852 184, 818 198 C795 208, 775 216, 788 232 C805 252, 792 276, 762 292 C740 304, 756 322, 738 342 C718 364, 682 374, 668 392 C652 412, 675 434, 642 454 C605 476, 560 468, 520 486 C480 504, 438 518, 385 512 C345 508, 315 538, 265 544 C215 550, 175 524, 128 538 C82 552, 42 544, 0 562 Z"
          fill="#dfff00"
        />
      </svg>

      {/* Bottom Right Yellow Wave Accent matching reference */}
      <div
        className="absolute bottom-0 right-0 w-2/3 h-10 sm:h-14 bg-[#dfff00] pointer-events-none z-0"
        style={{
          clipPath: 'polygon(18% 100%, 42% 38%, 72% 62%, 100% 0%, 100% 100%)',
        }}
      />

      {/* Decorative 4-Point Star Sparkles */}
      <svg
        className="hidden md:block absolute top-8 right-[36%] w-7 h-7 text-[#e5ff00] pointer-events-none z-10"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5Z" />
      </svg>
      <svg
        className="hidden md:block absolute top-24 right-8 w-9 h-9 text-[#ff2e93] pointer-events-none z-10"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5Z" />
      </svg>

      {/* Full-Width Hero Content Container */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
        transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full px-4 pt-3 pb-8 sm:px-8 sm:pt-5 lg:px-10 lg:pt-6 lg:pb-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center"
      >
        {/* ── Left Column: Paint Splash Content ── */}
        <div className="lg:col-span-7 relative flex flex-col items-center lg:items-start justify-start self-start">
          {/* Mobile/Tablet Paint-Style Yellow Container (desktop uses full SVG paint splash above) */}
          <div className="relative w-full max-w-[740px] px-5 py-7 sm:px-9 sm:py-9 lg:px-6 lg:py-4 rounded-[28px] lg:rounded-none bg-[#dfff00] lg:bg-transparent border-[3px] border-[#111111] lg:border-0 shadow-[6px_6px_0_#111111] lg:shadow-none">
            {/* Crisp Windows Arrow Cursor with Click Burst (matching reference image top-right of splash) */}
            <div className="hidden sm:block absolute top-1 right-6 lg:top-0 lg:right-12 z-20 pointer-events-none">
              <svg width="54" height="54" viewBox="0 0 64 64" fill="none">
                <line x1="22" y1="6" x2="22" y2="15" stroke="#111" strokeWidth="3" strokeLinecap="round" />
                <line x1="11" y1="11" x2="17" y2="17" stroke="#111" strokeWidth="3" strokeLinecap="round" />
                <line x1="33" y1="11" x2="27" y2="17" stroke="#111" strokeWidth="3" strokeLinecap="round" />
                <line x1="7" y1="22" x2="15" y2="22" stroke="#111" strokeWidth="3" strokeLinecap="round" />
                <path
                  d="M22 20L48 34L36 38L44 50L38 54L30 42L22 50V20Z"
                  fill="#FFFFFF"
                  stroke="#111111"
                  strokeWidth="3.5"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div className="relative z-10 flex flex-col items-center lg:items-start text-center lg:text-left w-full">
              {/* Stacked 3D Block Title: "#HASHTAG SOCIETY" straight (0deg) */}
              <div className="inline-block lg:pl-2">
                <h1
                  className="font-cartoon font-black uppercase tracking-normal leading-[0.94] select-none"
                  style={{ fontSize: 'clamp(2.65rem, 6.8vw, 5.75rem)' }}
                >
                  <span className="block hero-stroke-purple">#HASHTAG</span>
                  <span className="block hero-stroke-pink mt-1">SOCIETY</span>
                </h1>
              </div>

              {/* Clean Tagline matching reference */}
              <p className="mt-5 lg:pl-3 font-display font-bold text-sm sm:text-lg text-[#111111] flex flex-wrap items-center justify-center lg:justify-start gap-2.5 sm:gap-3">
                <span>Build</span>
                <span className="text-[#7c3aed]">✦</span>
                <span>Innovate</span>
                <span className="text-[#ff2e93]">✦</span>
                <span>Collaborate</span>
                <span className="text-[#06b6d4]">✦</span>
                <span>Organize</span>
              </p>

              {/* Clean White Description Block */}
              <div className="mt-4 lg:ml-2 bg-white/95 border-2 border-[#111111] rounded-xl px-5 py-3 shadow-[3px_3px_0_#111111] text-center lg:text-left max-w-xl">
                <p className="text-xs sm:text-[15px] text-[#111111] font-body font-medium leading-relaxed">
                  A community-driven tech hub at{' '}
                  <span className="font-bold text-[#6d28d9]">JIMS Greater Noida</span>{' '}
                  dedicated to building, learning, and leading the future of technology.
                </p>
              </div>

              {/* Tactile Pill Buttons */}
              <div className="mt-5 lg:ml-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 w-full sm:w-auto">
                <Link
                  to="/about"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#facc15] hover:bg-white text-[#111111] border-[3px] border-[#111111] shadow-[4px_4px_0_#111111] font-display font-bold text-sm sm:text-base transition-all hover:-translate-y-0.5"
                >
                  <span>About Us</span>
                  <ArrowRight size={17} />
                </Link>
                <Link
                  to="/events"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#6d28d9] hover:bg-[#ff2e93] text-white border-[3px] border-[#111111] shadow-[4px_4px_0_#111111] font-display font-bold text-sm sm:text-base transition-all hover:-translate-y-0.5"
                >
                  <span>Explore Events</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* ── Right Column: Larger Tilted XP Team Photo Window + Computer Mascot ── */}
        <div className="lg:col-span-5 relative flex items-center justify-center lg:justify-end lg:pr-4 pt-2 lg:pt-4">
          <div className="relative w-full max-w-[440px] sm:max-w-[540px] lg:max-w-[560px]">
            <div
              className="xp-window border-[3px] border-[#111111] shadow-[8px_8px_0_#111111] bg-[#dfff00] p-1.5"
              style={{ transform: 'rotate(-2.5deg)' }}
            >
              <div className="bg-[#6d28d9] border-2 border-[#111111] px-3 py-1.5 flex items-center justify-between mb-1.5">
                <span className="font-display text-xs font-bold text-white">
                  Hashtag — JIMS Greater Noida
                </span>
                <div className="flex items-center gap-1">
                  <span className="xp-win-ctrl w-4 h-4 text-[9px]">_</span>
                  <span className="xp-win-ctrl w-4 h-4 text-[9px]">□</span>
                  <span className="xp-win-ctrl xp-win-ctrl-close w-4 h-4 text-[9px]">×</span>
                </div>
              </div>

              <div className="border-2 border-[#111111] overflow-hidden bg-white aspect-[4/3]">
                <img
                  src="/images/team-hero.jpg"
                  alt="The Hashtag Society Team"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Attached Computer Mascot Cutout */}
            <motion.img
              src="/images/retro-pc-mascot.png"
              alt="Hashtag Retro Computer"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:block absolute -bottom-10 -right-5 w-40 md:w-48 h-auto pointer-events-none select-none drop-shadow-[4px_4px_0_rgba(17,17,17,0.75)]"
            />
          </div>
        </div>
      </motion.div>
    </div>
  )
}
