import React, { useRef } from 'react'
import { motion, useSpring, useTransform } from 'framer-motion'

interface AlumniMember {
  name: string
  batch?: string
  role: string
  photo: string
  accent: string
  email?: string
  linkedin?: string
  social?: {
    github?: string
    linkedin?: string
    instagram?: string
  }
}

interface AlumniCardProps {
  member: AlumniMember
}

const AlumniCard: React.FC<AlumniCardProps> = ({ member }) => {
  const { name, role, photo, accent, email, linkedin, social } = member
  const containerRef = useRef<HTMLDivElement>(null)

  const x = useSpring(0, { stiffness: 140, damping: 22 })
  const y = useSpring(0, { stiffness: 140, damping: 22 })

  const rotateX = useTransform(y, [-0.5, 0.5], [7, -7])
  const rotateY = useTransform(x, [-0.5, 0.5], [-7, 7])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect()
    if (!rect) return
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    x.set(px)
    y.set(py)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
        perspective: 1200,
        willChange: 'transform',
      }}
      className="relative w-full h-full group"
    >
      <div className="xp-window h-full flex flex-col transition-transform duration-200 group-hover:-translate-y-1">
        {/* XP Window Titlebar */}
        <div
          className="px-3 py-1.5 border-b-2 border-[#111111] flex items-center justify-between"
          style={{ background: accent || '#e5ff00' }}
        >
          <span className="font-display text-[10px] font-bold text-[#111111] truncate uppercase">
            Alumni Profile
          </span>
          <div className="flex items-center gap-1">
            <span className="xp-win-ctrl w-4 h-4 text-[9px]">_</span>
            <span className="xp-win-ctrl xp-win-ctrl-close w-4 h-4 text-[9px]">×</span>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-7 bg-[#faf7ee] halftone-dots-dark flex-1 flex flex-col items-center justify-between text-center gap-4">
          {/* Photo Frame */}
          <div className="relative">
            <div className="w-24 h-24 sm:w-28 sm:h-28 p-1 bg-[#6d28d9] border-2 border-[#111111] shadow-pixel">
              <img
                src={photo}
                alt={name}
                className="w-full h-full object-cover border border-[#111111] transition-transform duration-500 group-hover:scale-105"
                onError={(e) => {
                  e.currentTarget.src = `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name)}&backgroundColor=6d28d9&textColor=e5ff00`
                }}
              />
            </div>
          </div>

          {/* Info */}
          <div className="flex flex-col gap-1.5 w-full">
            <h3 className="text-xl font-display font-bold text-[#111111] leading-tight">
              {name}
            </h3>
            <div className="inline-block mx-auto px-2.5 py-1 bg-[#e5ff00] border-2 border-[#111111] shadow-[2px_2px_0_#111]">
              <p className="font-retro text-[10px] font-bold text-[#111111] uppercase">
                {role}
              </p>
            </div>
          </div>

          {/* Social Buttons */}
          <div className="mt-auto flex items-center gap-2.5 pt-2">
            {email && (
              <SocialBtn href={`mailto:${email}`} label="Email">
                <EnvelopeIcon />
              </SocialBtn>
            )}
            {social ? (
              <>
                {social.github && (
                  <SocialBtn href={social.github} label="GitHub">
                    <GitHubIcon />
                  </SocialBtn>
                )}
                {social.linkedin && (
                  <SocialBtn href={social.linkedin} label="LinkedIn">
                    <LinkedInIcon />
                  </SocialBtn>
                )}
                {social.instagram && (
                  <SocialBtn href={social.instagram} label="Instagram">
                    <InstagramIcon />
                  </SocialBtn>
                )}
              </>
            ) : (
              linkedin && (
                <SocialBtn href={linkedin} label="LinkedIn">
                  <LinkedInIcon />
                </SocialBtn>
              )
            )}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

const SocialBtn: React.FC<{ href: string; label: string; children: React.ReactNode }> = ({
  href,
  label,
  children,
}) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
    className="xp-bevel-btn w-10 h-10 flex items-center justify-center hover:!bg-[#e5ff00]"
  >
    {children}
  </a>
)

const EnvelopeIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
)

const LinkedInIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
)

const GitHubIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
)

const InstagramIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
)

export default AlumniCard
