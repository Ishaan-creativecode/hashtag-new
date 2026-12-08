import React from 'react'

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

  const atIndex = role.indexOf('@')
  const roleTitle = atIndex !== -1 ? role.slice(0, atIndex).trim() : role
  const roleOrg = atIndex !== -1 ? role.slice(atIndex).trim() : ''

  return (
    <div className="relative w-full h-full group">
      <div className="xp-window h-full flex flex-col overflow-hidden transition-transform duration-200 group-hover:-translate-y-1.5">
        {/* XP Window Titlebar */}
        <div
          className="px-3.5 py-2 border-b-[3px] border-[#111111] flex items-center justify-between"
          style={{ background: accent || '#e5ff00' }}
        >
          <span className="font-mono text-[10px] font-bold text-[#111111] truncate uppercase tracking-wider">
            Alumni Profile
          </span>
          <div className="flex items-center gap-1">
            <span className="xp-win-ctrl w-4 h-4 text-[9px]">_</span>
            <span className="xp-win-ctrl xp-win-ctrl-close w-4 h-4 text-[9px]">×</span>
          </div>
        </div>

        {/* High-Visibility Bright-Backdrop Photo Frame (Centered Cutouts for all Alumni) */}
        <div className="p-3 bg-[#14082b] border-b-[3px] border-[#111111]">
          <div
            className="w-full h-72 sm:h-80 overflow-hidden border-2 border-[#111111] shadow-[4px_4px_0_#111] flex items-center justify-center"
            style={{
              background: 'radial-gradient(circle at 50% 42%, #a855f7 0%, #6d28d9 58%, #3b1f7a 100%)',
            }}
          >
            <img
              src={photo}
              alt={name}
              loading="eager"
              decoding="async"
              className="w-full h-full object-contain object-center p-2 transition-transform duration-500 group-hover:scale-105"
              onError={(e) => {
                e.currentTarget.src = `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name)}&backgroundColor=6d28d9&textColor=e5ff00`
              }}
            />
          </div>
        </div>

        {/* Details Below Image in Crisp Contrasting Fonts (Dark Theme Palette) */}
        <div className="p-5 sm:p-6 bg-[#1e0e3d] halftone-dots flex-1 flex flex-col items-center justify-between text-center gap-4">
          <div className="flex flex-col items-center gap-2 w-full">
            <h3 className="text-2xl font-cartoon font-bold text-white tracking-wide leading-tight drop-shadow-[2px_2px_0_#111]">
              {name}
            </h3>

            <p className="font-body font-semibold text-sm text-[#e2d9f3] leading-snug">
              {roleTitle}
            </p>

            {roleOrg ? (
              <span
                className="inline-block px-3 py-1 border-2 border-[#111111] shadow-[2px_2px_0_#111] font-mono text-xs font-bold text-[#111111] tracking-tight"
                style={{ background: accent || '#e5ff00' }}
              >
                {roleOrg}
              </span>
            ) : (
              <span
                className="inline-block px-3 py-1 border-2 border-[#111111] shadow-[2px_2px_0_#111] font-mono text-[11px] font-bold text-[#111111] uppercase tracking-wider"
                style={{ background: accent || '#e5ff00' }}
              >
                Hashtag Alumni
              </span>
            )}
          </div>

          {/* Social Buttons */}
          <div className="w-full pt-3 border-t-2 border-white/15 flex items-center justify-center gap-2.5">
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
    </div>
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
