import { useEffect, useState, useRef } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Globe, FolderCheck, Mail, Home, Info, Calendar, Users, BookOpen, Award } from 'lucide-react'

const START_ITEMS = [
  { label: 'Home', path: '/', icon: Home, color: '#e5ff00' },
  { label: 'About Us', path: '/about', icon: Info, color: '#a855f7' },
  { label: 'Events', path: '/events', icon: Calendar, color: '#ff2e93' },
  { label: 'Team', path: '/team', icon: Users, color: '#06b6d4' },
  { label: 'Blogs', path: '/blogs', icon: BookOpen, color: '#facc15' },
  { label: 'Alumni', path: '/alumni', icon: Award, color: '#84cc16' },
]

function getRouteLabel(pathname: string): string {
  if (pathname === '/') return 'Hashtag — Home'
  if (pathname.startsWith('/about')) return 'Hashtag — About'
  if (pathname.startsWith('/events')) return 'Hashtag — Events'
  if (pathname.startsWith('/team')) return 'Hashtag — Team'
  if (pathname.startsWith('/blogs')) return 'Hashtag — Blogs'
  if (pathname.startsWith('/alumni')) return 'Hashtag — Alumni'
  return 'Hashtag'
}

export default function Taskbar(): JSX.Element {
  const [startOpen, setStartOpen] = useState(false)
  const [timeStr, setTimeStr] = useState('')
  const location = useLocation()
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const updateClock = () => {
      const d = new Date()
      const hrs = d.getHours()
      const mins = String(d.getMinutes()).padStart(2, '0')
      const suffix = hrs >= 12 ? 'PM' : 'AM'
      const h12 = hrs % 12 || 12
      setTimeStr(`${h12}:${mins} ${suffix}`)
    }
    updateClock()
    const timer = setInterval(updateClock, 15000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    setStartOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (startOpen && menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setStartOpen(false)
      }
    }
    document.addEventListener('mousedown', onDocClick)
    return () => document.removeEventListener('mousedown', onDocClick)
  }, [startOpen])

  return (
    <div ref={menuRef} className="fixed bottom-0 left-0 right-0 z-[120]">
      {/* ── Windows XP Start Menu Popup ── */}
      <AnimatePresence>
        {startOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            className="absolute bottom-11 left-2 w-72 xp-window z-[125]"
          >
            <div className="xp-titlebar px-3 py-2.5">
              <div className="flex items-center gap-2.5">
                <img
                  src="/hashtag-logo.png"
                  alt="Hashtag"
                  className="w-8 h-8 bg-[#2d175e] border border-[#111111] rounded p-0.5 object-contain"
                />
                <div>
                  <p className="font-display text-sm font-bold text-white leading-none">Hashtag</p>
                  <p className="font-body text-[10px] text-[#e5ff00] mt-0.5">JIMS Greater Noida</p>
                </div>
              </div>
            </div>

            <div className="bg-[#faf7ee] p-2 flex flex-col gap-1">
              {START_ITEMS.map((item) => {
                const Icon = item.icon
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === '/'}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-2.5 py-2 rounded-md border-2 transition-all font-display text-xs ${
                        isActive
                          ? 'bg-[#6d28d9] text-[#e5ff00] border-[#111111] shadow-[2px_2px_0_#111]'
                          : 'bg-white/80 text-[#111111] border-transparent hover:bg-[#e5ff00] hover:border-[#111111]'
                      }`
                    }
                  >
                    <span
                      className="w-6 h-6 rounded flex items-center justify-center border border-[#111111] flex-shrink-0"
                      style={{ background: item.color }}
                    >
                      <Icon size={14} className="text-[#111111]" />
                    </span>
                    <span className="font-bold">{item.label}</span>
                  </NavLink>
                )
              })}

              <div className="h-[2px] bg-[#111111]/15 my-1" />

              <button
                type="button"
                onClick={() => {
                  setStartOpen(false)
                  window.dispatchEvent(new CustomEvent('open-contact-modal'))
                }}
                className="flex items-center gap-3 px-2.5 py-2 rounded-md border-2 border-[#111111] bg-[#e5ff00] text-[#111111] hover:bg-[#6d28d9] hover:text-white transition-colors font-display text-xs font-bold text-left"
              >
                <span className="w-6 h-6 rounded flex items-center justify-center border border-[#111111] bg-white text-[#111111]">
                  <Mail size={14} />
                </span>
                <span>Contact Us</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Fixed Bottom XP Taskbar ── */}
      <div className="h-10 bg-gradient-to-b from-[#3b82f6] via-[#2563eb] to-[#1d4ed8] border-t-[3px] border-[#111111] px-2 flex items-center justify-between gap-2 text-white shadow-[0_-2px_10px_rgba(0,0,0,0.3)]">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={() => setStartOpen((s) => !s)}
            className={`px-3.5 py-1 rounded-r-xl rounded-l-md border-2 border-[#111111] font-display text-xs font-bold flex items-center gap-2 transition-transform cursor-pointer ${
              startOpen
                ? 'bg-[#15803d] text-white translate-y-[1px]'
                : 'bg-gradient-to-b from-[#84cc16] to-[#22c55e] text-[#111111] hover:brightness-105 shadow-[inset_1px_1px_0_#fff,2px_2px_0_#111]'
            }`}
            aria-label="Open Start Menu"
          >
            <span className="w-4 h-4 rounded-sm bg-[#2d175e] border border-[#111111] inline-flex items-center justify-center overflow-hidden">
              <img src="/hashtag-logo.png" alt="" className="w-3.5 h-3.5 object-contain" />
            </span>
            <span>start</span>
          </button>

          <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded bg-[#1d4ed8] border border-[#111111]/60 shadow-[inset_1px_1px_0_rgba(255,255,255,0.2)] font-display text-xs font-semibold text-white truncate max-w-[240px]">
            <Globe size={12} className="text-[#e5ff00] flex-shrink-0" />
            <span className="truncate">{getRouteLabel(location.pathname)}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
          <div className="hidden md:flex items-center gap-1.5 px-2.5 py-0.5 font-display text-[11px] font-semibold text-white/95">
            <FolderCheck size={13} className="text-[#e5ff00]" />
            <span>File Saved</span>
          </div>
          <div className="px-3 py-1 rounded bg-[#0ea5e9] text-[#111111] border-2 border-[#111111] font-display text-xs font-bold">
            {timeStr || '10:24 AM'}
          </div>
        </div>
      </div>
    </div>
  )
}
