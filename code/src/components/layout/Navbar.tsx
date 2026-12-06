import { useState, useEffect, useRef } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence, type Variants } from 'framer-motion'
import { X, Menu, Mail, Send, CheckCircle, AlertCircle } from 'lucide-react'

interface NavItem { label: string; path: string }

const NAV_ITEMS: NavItem[] = [
  { label: 'Home',   path: '/' },
  { label: 'About',  path: '/about' },
  { label: 'Events', path: '/events' },
  { label: 'Team',   path: '/team' },
  { label: 'Blogs',  path: '/blogs' },
  { label: 'Alumni', path: '/alumni' },
]

const mobileMenuVariants: Variants = {
  hidden:  { opacity: 0, x: '100%' },
  visible: { opacity: 1, x: 0, transition: { duration: 0.35, ease: [0.2, 0, 0, 1] } },
  exit:    { opacity: 0, x: '100%', transition: { duration: 0.28, ease: [0.2, 0, 0, 1] } },
}

const mobileLinkVariants: Variants = {
  hidden:  { opacity: 0, x: 30 },
  visible: (i: number) => ({
    opacity: 1, x: 0,
    transition: { delay: i * 0.06, duration: 0.25, ease: [0.2, 0, 0, 1] },
  }),
}

// ── Windows XP Contact Modal ─────────────────────────────────────
type FormState = 'idle' | 'sending' | 'success' | 'error'

function ContactModal({ onClose }: { onClose: () => void }) {
  const [name,    setName]    = useState('')
  const [email,   setEmail]   = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [state,   setState]   = useState<FormState>('idle')
  const overlayRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !message.trim()) return
    setState('sending')

    const mailtoHref = `mailto:hashtag.gn@jagannath.org?subject=${encodeURIComponent(subject || `Message from ${name}`)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`

    await new Promise(r => setTimeout(r, 600))
    window.open(mailtoHref, '_blank')
    setState('success')

    setTimeout(onClose, 2500)
  }

  return (
    <motion.div
      ref={overlayRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={e => { if (e.target === overlayRef.current) onClose() }}
      className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6 backdrop-blur-sm bg-black/75"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 20 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-[540px] xp-window gpu-accel max-h-[90vh] flex flex-col"
      >
        <div className="xp-titlebar px-3 py-2 flex-shrink-0">
          <div className="flex items-center gap-2">
            <Mail size={14} className="text-[#e5ff00]" />
            <span className="font-display text-xs font-bold">Contact Hashtag</span>
          </div>
          <button
            onClick={onClose}
            aria-label="Close contact form"
            className="xp-win-ctrl xp-win-ctrl-close"
          >
            ×
          </button>
        </div>

        <div className="p-5 sm:p-7 bg-[#faf7ee] text-[#111111] overflow-y-auto form-scrollbar flex-1">
          <div className="mb-5 pb-4 border-b-2 border-[#111111]/15 flex items-center gap-3">
            <div className="w-11 h-11 bg-[#6d28d9] text-[#e5ff00] border-2 border-[#111111] shadow-pixel rounded-lg flex items-center justify-center flex-shrink-0">
              <Mail size={20} />
            </div>
            <div>
              <h2 className="font-display font-bold text-2xl text-[#111111] leading-none">
                Get in Touch
              </h2>
              <p className="text-xs text-[#4c1d95] font-body font-semibold mt-1">
                Have a question or want to collaborate? Send us a message.
              </p>
            </div>
          </div>

          {state === 'success' ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-8 bg-white border-2 border-[#111111] rounded-lg p-6 shadow-pixel"
            >
              <CheckCircle size={48} className="text-[#6d28d9] mb-3 mx-auto" />
              <h3 className="font-display font-bold text-2xl text-[#111111] mb-2">
                Message Dispatched!
              </h3>
              <p className="text-sm text-[#333333] font-body">
                Your email client has opened with the message pre-filled. We'll get back to you soon!
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <FormField
                  label="Name"
                  placeholder="Your name"
                  value={name}
                  onChange={setName}
                  required
                />
                <FormField
                  label="Email"
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={setEmail}
                  required
                />
              </div>

              <FormField
                label="Subject"
                placeholder="What's this about?"
                value={subject}
                onChange={setSubject}
              />

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-display font-bold text-[#111111] uppercase">
                  Message <span className="text-[#ff2e93]">*</span>
                </label>
                <textarea
                  placeholder="Tell us what's on your mind..."
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  required
                  rows={4}
                  className="bg-white border-2 border-[#111111] rounded-md px-3.5 py-2.5 text-[#111111] text-sm outline-none focus:border-[#6d28d9] font-body leading-relaxed min-h-[100px] shadow-[inset_2px_2px_0_rgba(0,0,0,0.08)]"
                />
              </div>

              {state === 'error' && (
                <div className="flex items-center gap-2 px-3.5 py-2.5 bg-red-100 border-2 border-[#111111] rounded-md text-red-700 text-xs font-bold">
                  <AlertCircle size={16} />
                  Something went wrong. Please try again.
                </div>
              )}

              <button
                type="submit"
                disabled={state === 'sending'}
                className="btn-primary w-full py-3 text-sm"
              >
                {state === 'sending' ? (
                  <>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="animate-spin">
                      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                    </svg>
                    Sending…
                  </>
                ) : (
                  <>
                    <Send size={15} />
                    Send Message
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}

function FormField({
  label, placeholder, value, onChange, type = 'text', required = false,
}: {
  label: string; placeholder: string; value: string; onChange: (v: string) => void
  type?: string; required?: boolean
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-display font-bold text-[#111111] uppercase">
        {label} {required && <span className="text-[#ff2e93]">*</span>}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={e => onChange(e.target.value)}
        required={required}
        className="bg-white border-2 border-[#111111] rounded-md px-3.5 py-2 text-[#111111] text-sm outline-none focus:border-[#6d28d9] font-body w-full shadow-[inset_2px_2px_0_rgba(0,0,0,0.08)]"
      />
    </div>
  )
}

// ── Main Navbar ──────────────────────────────────────────────────
export default function Navbar(): JSX.Element {
  const [scrolled, setScrolled]       = useState(false)
  const [mobileOpen, setMobileOpen]   = useState(false)
  const [revealed, setRevealed]       = useState(() => {
    if (typeof window === 'undefined') return true
    return window.location.pathname !== '/' && window.location.pathname !== ''
  })
  const [navVisible, setNavVisible]   = useState(true)
  const [contactOpen, setContactOpen] = useState(false)
  const lastScrollY                   = useRef(0)
  const location                      = useLocation()

  useEffect(() => {
    const onReveal = () => setRevealed(true)
    window.addEventListener('site-revealed', onReveal)
    return () => window.removeEventListener('site-revealed', onReveal)
  }, [])

  useEffect(() => {
    const onOpenContact = () => setContactOpen(true)
    window.addEventListener('open-contact-modal', onOpenContact)
    return () => window.removeEventListener('open-contact-modal', onOpenContact)
  }, [])

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY
      const diff     = currentY - lastScrollY.current
      setScrolled(currentY > 40)
      if (currentY > 120) {
        if (diff > 8)        setNavVisible(false)
        else if (diff < -5)  setNavVisible(true)
      } else {
        setNavVisible(true)
      }
      lastScrollY.current = currentY
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setNavVisible(true)
  }, [location.pathname])

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
      document.body.style.touchAction = 'none'
    } else {
      document.body.style.overflow = ''
      document.body.style.touchAction = ''
    }
    return () => {
      document.body.style.overflow = ''
      document.body.style.touchAction = ''
    }
  }, [mobileOpen])

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-[100] gpu-accel"
        style={{
          background: scrolled ? 'rgba(33, 17, 69, 0.96)' : 'rgba(28, 13, 59, 0.9)',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
          borderBottom: '3px solid #111111',
          boxShadow: scrolled ? '0 3px 0 #e5ff00' : 'none',
          opacity: revealed ? 1 : 0,
          transform: !revealed ? 'translateY(-100%)' : navVisible ? 'translateY(0)' : 'translateY(-110%)',
          transition: 'transform 0.55s var(--ease-expo), opacity 0.55s var(--ease-expo), background 0.3s ease, box-shadow 0.3s ease',
        }}
      >
        <div
          className="w-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4"
          style={{ paddingTop: scrolled ? '8px' : '10px', paddingBottom: scrolled ? '8px' : '10px' }}
        >
          {/* ── Top-Left: Attached Hashtag Logo + JIMS Logo ── */}
          <div className="flex items-center gap-2 sm:gap-2.5 flex-shrink-0">
            <NavLink
              to="/"
              className="flex items-center gap-2 px-2.5 py-1 rounded-lg bg-[#2d175e] border-2 border-[#111111] shadow-[2px_2px_0_#111] hover:border-[#e5ff00] transition-colors"
              aria-label="Hashtag Home"
            >
              <img
                src="/hashtag-logo.png"
                alt="Hashtag Logo"
                className="h-7 sm:h-8 w-auto object-contain"
              />
            </NavLink>

            <a
              href="https://jimsgn.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center px-2 py-1 rounded-lg bg-white border-2 border-[#111111] shadow-[2px_2px_0_#111] hover:bg-[#e5ff00] transition-colors"
              aria-label="JIMS Greater Noida"
            >
              <img
                src="/jims-logo.png"
                alt="JIMS Greater Noida"
                className="h-6 sm:h-7 w-auto object-contain"
              />
            </a>
          </div>

          {/* ── Right: Desktop Nav Tabs + Contact Us button ── */}
          <div className="hidden min-[820px]:flex items-center gap-3 flex-shrink-0">
            <div className="flex items-center gap-1 bg-[#160a2e] p-1 rounded-lg border-2 border-[#111111] shadow-[3px_3px_0_#111]">
              {NAV_ITEMS.map(({ label, path }) => (
                <NavLink
                  key={path}
                  to={path}
                  end={path === '/'}
                  className={({ isActive }) =>
                    `relative px-3.5 py-1.5 rounded-md text-xs font-display font-bold tracking-wide transition-all duration-150 border-2 ${
                      isActive
                        ? 'bg-[#e5ff00] text-[#111111] border-[#111111] shadow-[2px_2px_0_#111]'
                        : 'text-white/90 border-transparent hover:bg-[#6d28d9] hover:text-[#e5ff00]'
                    }`
                  }
                >
                  {label}
                </NavLink>
              ))}
            </div>

            <button
              onClick={() => setContactOpen(true)}
              className="xp-bevel-btn flex items-center gap-2 text-xs font-bold px-4 py-2"
            >
              <Mail size={14} className="text-[#6d28d9]" />
              <span>Contact Us</span>
            </button>
          </div>

          {/* ── Mobile hamburger ── */}
          <button
            className="max-[819px]:inline-flex min-[820px]:hidden items-center justify-center p-2 rounded-md bg-[#e5ff00] text-[#111111] border-2 border-[#111111] shadow-[2px_2px_0_#111]"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* ── Mobile Full-Screen Menu Overlay ── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            variants={mobileMenuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 z-[99] flex flex-col bg-[#160a2e] pixel-grid-pattern"
          >
            <div className="w-full flex flex-col pt-24 px-5 gap-3 overflow-y-auto pb-24">
              <div className="xp-titlebar rounded-md mb-1">
                <span className="font-display text-xs font-bold">Navigation Menu</span>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="xp-win-ctrl xp-win-ctrl-close"
                  aria-label="Close mobile menu"
                >
                  ×
                </button>
              </div>
              {NAV_ITEMS.map(({ label, path }, idx) => (
                <motion.div
                  key={path}
                  variants={mobileLinkVariants}
                  initial="hidden"
                  animate="visible"
                  custom={idx}
                >
                  <NavLink
                    to={path}
                    end={path === '/'}
                    className={({ isActive }) =>
                      `block px-4 py-3.5 rounded-lg text-lg font-display font-bold border-2 border-[#111111] shadow-pixel transition-colors ${
                        isActive
                          ? 'bg-[#e5ff00] text-[#111111]'
                          : 'bg-[#2d175e] text-white hover:bg-[#6d28d9]'
                      }`
                    }
                  >
                    {label}
                  </NavLink>
                </motion.div>
              ))}

              <motion.div
                variants={mobileLinkVariants}
                initial="hidden"
                animate="visible"
                custom={NAV_ITEMS.length}
                className="mt-4"
              >
                <button
                  onClick={() => { setMobileOpen(false); setContactOpen(true) }}
                  className="btn-primary w-full justify-center"
                >
                  <Mail size={16} />
                  <span>Contact Us</span>
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Contact Modal ── */}
      <AnimatePresence>
        {contactOpen && (
          <ContactModal onClose={() => setContactOpen(false)} />
        )}
      </AnimatePresence>
    </>
  )
}
