import { NavLink } from 'react-router-dom'
import { Mail, MapPin } from 'lucide-react'

export default function Footer(): JSX.Element {
  return (
    <footer className="relative border-t-4 border-[#111111] bg-[#1b0b38]/40 mt-4 pb-4 overflow-hidden">
      {/* ── Top Dark Strip (2/3rd height) ── */}
      <div className="border-b-2 border-[#111111] bg-[#160a2e]/70 relative z-10">
        <div className="max-w-7xl mx-auto px-6 pt-16 pb-5">
          <p className="text-white/85 text-xs font-display font-bold tracking-[0.2em] uppercase">
            Hashtag — JIMS Greater Noida
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 lg:gap-16">
          {/* Brand + Uploaded Logos */}
          <div className="md:col-span-2">
            <div className="flex flex-wrap items-center gap-4 mb-5">
              <NavLink
                to="/"
                className="flex items-center p-2.5 rounded-lg bg-[#2d175e] border-2 border-[#111111] shadow-pixel hover:border-[#e5ff00] transition-colors"
                aria-label="Hashtag Home"
              >
                <img
                  src="/hashtag-logo.png"
                  alt="Hashtag"
                  className="h-12 w-auto object-contain"
                />
              </NavLink>
              <a
                href="https://jimsgn.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg bg-white border-2 border-[#111111] shadow-pixel hover:bg-[#e5ff00] transition-colors"
                aria-label="JIMS Greater Noida"
              >
                <img
                  src="/jims-logo.png"
                  alt="JIMS Greater Noida"
                  className="h-10 w-auto object-contain"
                />
              </a>
            </div>
            <p className="text-text-muted font-body leading-relaxed max-w-sm mb-6">
              We are a community of developers, designers, and creators coming together to build the future at JIMS. Join us to learn, innovate, and grow.
            </p>
            <div className="flex gap-3">
              {[
                { label: 'X', path: 'https://x.com/Hashtag_Jemtec', icon: <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4l11.733 16h4.267l-11.733 -16z"/><path d="M20 4L4 20"/></svg> },
                { label: 'Instagram', path: 'https://www.instagram.com/hashtag.jemtec', icon: <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg> },
                { label: 'LinkedIn', path: 'https://www.linkedin.com/company/hashtag-jemtec-official/', icon: <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg> },
                { label: 'YouTube', path: 'https://www.youtube.com/@hashtagjemtec', icon: <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z"/><polygon points="10 9 15 12 10 15"/></svg> },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.path}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="xp-bevel-btn w-11 h-11 flex items-center justify-center hover:!bg-[#e5ff00]"
                  aria-label={social.label}
                  title={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-[#e5ff00] font-display font-bold text-sm uppercase tracking-wider mb-5">
              Navigation
            </h3>
            <ul className="flex flex-col gap-3">
              {[
                { label: 'Home', to: '/' },
                { label: 'About Us', to: '/about' },
                { label: 'Events', to: '/events' },
                { label: 'Event Moments', to: '/event-moments' },
                { label: 'Team', to: '/team' },
                { label: 'Blogs', to: '/blogs' },
                { label: 'Alumni', to: '/alumni' },
              ].map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    className="text-white/85 hover:text-[#e5ff00] transition-colors text-sm font-body font-semibold inline-block py-0.5"
                  >
                    &gt; {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-[#e5ff00] font-display font-bold text-sm uppercase tracking-wider mb-5">
              Contact
            </h3>
            <ul className="flex flex-col gap-4 mb-6">
              <li className="text-text-muted text-sm flex items-start gap-3">
                <MapPin size={16} className="mt-0.5 flex-shrink-0 text-[#e5ff00]" />
                <a
                  href="https://www.google.com/maps/search/?api=1&query=48%2F4%2C%20Knowledge%20Park%20III%2C%20Greater%20Noida%2C%20Noida%2C%20Uttar%20Pradesh%20201310"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="leading-snug hover:text-[#e5ff00] transition-colors"
                >
                  48/4, Knowledge Park III, Greater Noida, Uttar Pradesh 201310
                </a>
              </li>
              <li className="text-text-muted text-sm flex items-center gap-3">
                <Mail size={16} className="flex-shrink-0 text-[#e5ff00]" />
                <a
                  href="mailto:hashtag.gn@jagannath.org"
                  className="leading-snug hover:text-[#e5ff00] transition-colors"
                >
                  hashtag.gn@jagannath.org
                </a>
              </li>
            </ul>
            <div className="lg:hidden">
              <button
                onClick={() => window.dispatchEvent(new CustomEvent('open-contact-modal'))}
                className="btn-primary text-xs py-2.5 px-4"
              >
                <Mail size={14} />
                <span>Contact Us</span>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 flex border-t-2 border-white/15 justify-between items-center flex-wrap gap-4">
          <p className="text-white/75 text-xs font-body">
            © {new Date().getFullYear()} Hashtag Official. All rights reserved.
          </p>
          <div className="text-[#e5ff00] text-xs font-display font-bold">
            ★ Crafted by the Hashtag Team
          </div>
        </div>
      </div>
    </footer>
  )
}
