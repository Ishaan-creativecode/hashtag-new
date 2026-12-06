import React, { useRef, useState, useEffect } from 'react'

export interface TeamMember {
  id?: string
  name: string
  title: string
  avatarUrl: string
  department?: string
  social?: { github?: string; linkedin?: string; instagram?: string }
  isLeader?: boolean
}

interface TeamCard3DProps {
  member: TeamMember
  accentColor?: string
}

const TeamCard3D: React.FC<TeamCard3DProps> = ({ member, accentColor = '#e5ff00' }) => {
  const tiltRef = useRef<HTMLDivElement>(null)
  const [isFlipped, setIsFlipped] = useState(false)
  const [isTouch, setIsTouch] = useState(false)

  useEffect(() => {
    setIsTouch(typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches)
  }, [])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isTouch) return
    const el = tiltRef.current
    if (!el) return
    const rect = e.currentTarget.getBoundingClientRect()
    const mx = e.clientX - (rect.left + rect.width / 2)
    const my = e.clientY - (rect.top + rect.height / 2)
    const rotX = (-my / (rect.height / 2)) * 7
    const rotY = (mx / (rect.width / 2)) * 7
    el.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`
  }

  const handleMouseEnter = () => {
    if (isTouch) return
    setIsFlipped(true)
  }

  const handleMouseLeave = () => {
    if (isTouch) return
    setIsFlipped(false)
    const el = tiltRef.current
    if (el) {
      el.style.transform = 'rotateX(0deg) rotateY(0deg)'
    }
  }

  const handleTap = () => {
    if (!isTouch) return
    setIsFlipped((current) => !current)
  }

  return (
    <div
      className="group h-[250px] min-[400px]:h-[275px] sm:h-[335px]"
      style={{ perspective: '1200px', width: '100%' }}
      onClick={handleTap}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
    >
      <div
        ref={tiltRef}
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          transformStyle: 'preserve-3d',
          willChange: 'transform',
          transition: 'transform 0.15s ease-in-out',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            transformStyle: 'preserve-3d',
            transition: 'transform 0.65s cubic-bezier(0.16, 1, 0.3, 1)',
            transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
            willChange: 'transform',
          }}
        >
          {/* ── FRONT FACE: Retro Windows XP Card ─────────────────────── */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              transform: 'rotateY(0deg)',
              borderRadius: '6px',
              overflow: 'hidden',
              background: '#faf7ee',
              border: '3px solid #111111',
              boxShadow: '6px 6px 0px #111111',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {/* Titlebar */}
            <div
              style={{
                background: accentColor,
                borderBottom: '2px solid #111111',
                padding: '5px 8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '6px',
                flexShrink: 0,
              }}
            >
              <span className="font-display text-[10px] font-bold text-[#111111] truncate uppercase">
                {member.department || 'Crew'}
              </span>
              <div className="flex items-center gap-1 flex-shrink-0">
                <span className="xp-win-ctrl w-3.5 h-3.5 text-[8px]">_</span>
                <span className="xp-win-ctrl xp-win-ctrl-close w-3.5 h-3.5 text-[8px]">×</span>
              </div>
            </div>

            {/* Photo Container */}
            <div
              className="halftone-dots"
              style={{
                flex: '0 0 58%',
                overflow: 'hidden',
                position: 'relative',
                padding: '10px',
                backgroundColor: '#3b1f7a',
                borderBottom: '2px solid #111111',
              }}
            >
              <img
                src={member.avatarUrl}
                alt={member.name}
                loading="lazy"
                decoding="async"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                  display: 'block',
                  transition: 'transform 0.5s ease',
                }}
                className="group-hover:scale-105"
              />
              {/* Pixel Role Tag */}
              <div style={{ position: 'absolute', top: '8px', right: '8px', zIndex: 2 }}>
                <span
                  className="font-retro"
                  style={{
                    display: 'inline-block',
                    padding: '2px 7px',
                    fontSize: '8px',
                    fontWeight: 700,
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    background: '#e5ff00',
                    color: '#111111',
                    border: '1.5px solid #111111',
                    boxShadow: '2px 2px 0 #111111',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {member.title}
                </span>
              </div>
            </div>

            {/* Info Footer */}
            <div
              className="halftone-dots-dark"
              style={{
                flex: '1 1 0',
                padding: '10px 12px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                gap: '4px',
                overflow: 'hidden',
                minHeight: 0,
              }}
            >
              <h3
                className="font-display"
                style={{
                  fontWeight: 700,
                  fontSize: 'clamp(0.9rem, 3.5vw, 1.15rem)',
                  color: '#111111',
                  lineHeight: 1.15,
                  margin: 0,
                  wordBreak: 'break-word',
                }}
              >
                {member.name}
              </h3>
              <p
                className="font-retro"
                style={{
                  fontSize: '9px',
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: '#6d28d9',
                  margin: 0,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                [{member.department}]
              </p>
              <p
                className="hidden sm:block font-mono"
                style={{
                  fontSize: '8px',
                  color: '#555555',
                  marginTop: '2px',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                }}
              >
                {isTouch ? 'Tap to flip ▸' : 'Hover to flip ▸'}
              </p>
            </div>
          </div>

          {/* ── BACK FACE: "HELLO, I AM ..." Nametag Sticker Style ───── */}
          <div
            className="halftone-dots"
            style={{
              position: 'absolute',
              inset: 0,
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              borderRadius: '6px',
              overflow: 'hidden',
              transform: 'rotateY(180deg)',
              backgroundColor: '#4c1d95',
              border: '3px solid #111111',
              boxShadow: '6px 6px 0px #111111',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 0 14px 0',
              boxSizing: 'border-box',
              pointerEvents: isFlipped ? 'auto' : 'none',
            }}
          >
            {/* Titlebar */}
            <div
              style={{
                width: '100%',
                background: '#e5ff00',
                borderBottom: '2px solid #111111',
                padding: '5px 8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <span className="font-display text-[10px] font-bold text-[#111111]">
                Profile Card
              </span>
              <span className="xp-win-ctrl xp-win-ctrl-close w-3.5 h-3.5 text-[8px]">×</span>
            </div>

            {/* Avatar Circle */}
            <div
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '4px',
                overflow: 'hidden',
                border: '2px solid #111111',
                boxShadow: '3px 3px 0 #e5ff00',
                background: '#faf7ee',
                flexShrink: 0,
                position: 'relative',
                zIndex: 2,
              }}
            >
              <img
                src={member.avatarUrl}
                alt={member.name}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'center top',
                  display: 'block',
                }}
                onError={(e) => {
                  const img = e.currentTarget
                  img.onerror = null
                  img.src = `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(member.name)}&backgroundColor=6d28d9&textColor=e5ff00`
                }}
              />
            </div>

            {/* "HELLO, I AM" Sticker Box (straight from photos/) */}
            <div
              style={{
                width: '88%',
                border: '2px solid #111111',
                boxShadow: '3px 3px 0 #111111',
                overflow: 'hidden',
                textAlign: 'center',
                zIndex: 2,
              }}
            >
              <div className="bg-[#ff2e93] text-white font-retro text-[8px] font-bold py-0.5 tracking-widest border-b border-[#111111]">
                HELLO, I AM
              </div>
              <div className="bg-white text-[#111111] px-2 py-1.5">
                <h3
                  className="font-display font-bold leading-tight m-0"
                  style={{ fontSize: 'clamp(0.85rem, 3.2vw, 1.05rem)' }}
                >
                  {member.name}
                </h3>
                <p className="font-retro text-[8px] font-bold text-[#6d28d9] uppercase mt-0.5 truncate">
                  {member.title}
                </p>
              </div>
            </div>

            {/* Social Links */}
            <div
              style={{
                display: 'flex',
                gap: '8px',
                flexWrap: 'wrap',
                justifyContent: 'center',
                position: 'relative',
                zIndex: 10,
                pointerEvents: 'auto',
              }}
            >
              {member.social?.github && (
                <BackSocialBtn href={member.social.github} label="GitHub">
                  <GitHubIcon />
                </BackSocialBtn>
              )}
              {member.social?.linkedin && (
                <BackSocialBtn href={member.social.linkedin} label="LinkedIn">
                  <LinkedInIcon />
                </BackSocialBtn>
              )}
              {member.social?.instagram && (
                <BackSocialBtn href={member.social.instagram} label="Instagram">
                  <InstagramIcon />
                </BackSocialBtn>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const BackSocialBtn: React.FC<{
  href: string
  label: string
  children: React.ReactNode
}> = ({ href, label, children }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
    onClick={(e) => e.stopPropagation()}
    className="xp-bevel-btn inline-flex items-center justify-center w-9 h-9 hover:!bg-[#e5ff00]"
    style={{
      pointerEvents: 'auto',
      WebkitTapHighlightColor: 'transparent',
      touchAction: 'manipulation',
    }}
  >
    {children}
  </a>
)

const GitHubIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
)
const LinkedInIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
)
const InstagramIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
)

export default TeamCard3D
