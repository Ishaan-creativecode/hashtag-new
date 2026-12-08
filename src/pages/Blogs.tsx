import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Clock } from 'lucide-react'
import { BLOGS } from '../constants/data'

export default function Blogs(): JSX.Element {
  return (
    <div className="relative z-10 pt-24">
      <section className="section px-4 sm:px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="text-center flex flex-col items-center mx-auto mb-12 md:mb-16"
          >
            <span className="pill pill-green mb-4 inline-flex">Hashtag Editorial</span>
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-bold leading-[1.0] mb-5 tracking-tight text-white drop-shadow-[4px_4px_0_#111]">
              Stories from the<br />
              <span className="text-[#e5ff00]">Frontier</span>
            </h1>
            <p className="text-text-muted text-base md:text-lg max-w-2xl font-body leading-relaxed mx-auto">
              Hackathons at Microsoft, campus coding sprints, esports showdowns, design battles, and behind-the-scenes stories from JIMS Greater Noida.
            </p>
          </motion.div>

          {/* All Blogs Together in One Unified Theme Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {BLOGS.map((blog, idx) => (
              <motion.article
                key={blog.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.06, duration: 0.45 }}
                whileHover={{ y: -5 }}
                className="xp-window flex flex-col overflow-hidden group"
              >
                <div
                  className="px-3.5 py-2 border-b-[3px] border-[#111111] flex items-center justify-between gap-2"
                  style={{ background: blog.accent || '#e5ff00' }}
                >
                  <span className="font-mono text-[11px] font-bold text-[#111111] uppercase truncate">
                    {blog.tag} · {blog.date}
                  </span>
                  <div className="flex items-center gap-1 flex-shrink-0">
                    <span className="xp-win-ctrl w-3.5 h-3.5 text-[8px]">_</span>
                    <span className="xp-win-ctrl xp-win-ctrl-close w-3.5 h-3.5 text-[8px]">×</span>
                  </div>
                </div>

                <Link
                  to={`/blogs/${blog.id}`}
                  className="block p-3 bg-[#14082b] border-b-2 border-[#111111]"
                >
                  <div className="overflow-hidden border-2 border-[#111111] bg-[#26124b] aspect-[16/10]">
                    <img
                      src={blog.coverImage}
                      alt={blog.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </Link>

                <div className="p-5 sm:p-6 bg-[#1e0e3d] text-white halftone-dots flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <Link to={`/blogs/${blog.id}`}>
                      <h2 className="text-xl font-display font-bold text-white group-hover:text-[#e5ff00] transition-colors leading-snug mb-2.5">
                        {blog.title}
                      </h2>
                    </Link>
                    <p className="text-[#e2d9f3] text-sm font-body leading-relaxed">
                      {blog.excerpt}
                    </p>
                  </div>

                  <div className="pt-4 border-t-2 border-white/15 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#111111] text-[#e5ff00] border border-[#e5ff00]/40 font-mono text-[10px] font-bold">
                      <Clock size={11} />
                      {blog.readTime}
                    </span>
                    <Link
                      to={`/blogs/${blog.id}`}
                      className="px-3.5 py-2 rounded-md bg-[#e5ff00] hover:bg-white text-[#111111] border-2 border-[#111111] shadow-[2px_2px_0_#111] font-display font-bold text-xs inline-flex items-center gap-1.5 transition-colors"
                    >
                      <span>Read Story</span>
                      <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
