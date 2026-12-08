import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import { BLOGS } from '../constants/data'

export default function BlogDetail(): JSX.Element {
  const { id } = useParams<{ id: string }>()
  const blog = BLOGS.find((b) => b.id === id)

  if (!blog) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-24 px-4">
        <div className="xp-window p-8 bg-[#faf7ee] text-[#111111] text-center max-w-md">
          <h1 className="text-3xl font-display font-bold mb-4">Blog Post Not Found</h1>
          <Link to="/blogs" className="btn-primary text-xs">
            Return to Blogs
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-28 pb-24 px-4 sm:px-6 relative">
      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <Link
            to="/blogs"
            className="xp-bevel-btn inline-flex items-center gap-2 text-xs font-bold uppercase px-4 py-2"
          >
            <ArrowLeft size={15} />
            Back to Stories
          </Link>
        </motion.div>

        <div className="xp-window">
          <div className="xp-titlebar">
            <span className="font-retro text-xs font-bold truncate uppercase">
              {blog.title} — Internet Explorer
            </span>
            <div className="flex gap-1 flex-shrink-0">
              <span className="xp-win-ctrl w-4 h-4 text-[9px]">_</span>
              <span className="xp-win-ctrl xp-win-ctrl-close w-4 h-4 text-[9px]">×</span>
            </div>
          </div>

          <div className="p-6 sm:p-10 md:p-12 bg-[#faf7ee] text-[#111111] halftone-dots-dark">
            <header className="mb-10 pb-8 border-b-2 border-[#111111]/15">
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <span className="px-3 py-1 bg-[#e5ff00] text-[#111111] border-2 border-[#111111] font-retro text-[10px] font-bold uppercase">
                  {blog.tag}
                </span>
                <span className="font-mono text-xs font-bold text-[#4c1d95] uppercase">
                  {blog.date} · {blog.readTime}
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl md:text-6xl font-display font-bold text-[#111111] mb-6 leading-[1.08]">
                {blog.title}
              </h1>

              <p className="text-lg sm:text-xl text-[#333333] font-body leading-relaxed border-l-4 border-[#6d28d9] pl-5">
                {blog.excerpt}
              </p>
            </header>

            {blog.coverImage && (
              <div className="mb-12 border-[3px] border-[#111111] shadow-pixel overflow-hidden bg-white">
                <img src={blog.coverImage} alt={blog.title} className="w-full h-auto" />
              </div>
            )}

            <article className="font-body text-[#222222] text-base sm:text-lg leading-[1.8]">
              {blog.id === 'welcome-to-hashtag' && (
                <div className="space-y-8">
                  <p>
                    Founded in the year 2019, HashTag aims to nurture knowledge, opportunities,
                    experience and collaborations within students. With a vision rooted in enriching the
                    student coding culture, Hashtag pulses with ideas, energy and moments that
                    unite learners.
                  </p>
                  <p>
                    Hashtag is not just a club, it's a platform that
                    welcomes students across all levels of experience, fostering a culture of peer
                    learning and inclusive growth. Hashtag welcomes participants from all technical
                    domains eager to build, learn and grow.
                  </p>
                  <div className="p-6 bg-[#e5ff00] border-2 border-[#111111] shadow-pixel font-display font-bold text-xl text-[#111111]">
                    "With every passing year, Hashtag continues to grow — inspiring creativity, building a community and shaping the future of student innovation."
                  </div>
                  <p>
                    The society has been actively organizing events, hackathons, and tech competitions felicitating its participants and the winners for their efforts and creativity.
                  </p>
                </div>
              )}

              {blog.id === 'defuse-or-die-the-ultimate-valorant-showdown' && (
                <div className="space-y-8">
                  <p>
                    Hashtag's event, <strong>"VCT Hashtag"</strong>, was held on 24th March,
                    2025. It was a competitive Valorant gaming event that
                    brought together five teams, each consisting of five players, competing in a
                    series of matches to determine the champion.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-10">
                    <img
                      src="/images/Blogs/vct-action.jpg"
                      alt="VCT Action"
                      className="border-2 border-[#111111] shadow-pixel"
                    />
                    <img
                      src="/images/Blogs/players.jpg"
                      alt="Players"
                      className="border-2 border-[#111111] shadow-pixel"
                    />
                  </div>

                  <h3 className="text-2xl sm:text-3xl text-[#111111] font-display font-bold pt-4">
                    Strategic Outcomes
                  </h3>
                  <ul className="space-y-3 list-none p-0">
                    {[
                      'Promote Esports Culture: To encourage participation in esports.',
                      'Enhance Teamwork and Strategy: Real-time coordination challenges.',
                      'Skill Development: Enhancing gaming and decision-making skills.',
                      'Community Engagement: Fostering connections among enthusiasts.',
                    ].map((item, i) => (
                      <li key={i} className="flex gap-3 items-start text-[#111111]">
                        <span className="w-6 h-6 bg-[#6d28d9] text-[#e5ff00] border border-[#111111] flex-shrink-0 flex items-center justify-center font-retro text-xs mt-0.5">
                          ✓
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="bg-[#4c1d95] text-white border-2 border-[#111111] shadow-pixel p-6 sm:p-8 my-10">
                    <h4 className="text-xl font-retro text-[#e5ff00] uppercase mb-5">Event Brief</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm">
                      {[
                        { l: 'Department', v: 'Computer Science & Engineering' },
                        { l: 'Date', v: '24 March 2025' },
                        { l: 'Venue', v: 'AI Lab' },
                        { l: 'Students', v: '50+ Participants' },
                      ].map((item, i) => (
                        <div key={i} className="flex flex-col gap-1">
                          <span className="text-[#e5ff00] font-retro uppercase text-[10px]">
                            {item.l}
                          </span>
                          <span className="text-white font-semibold">{item.v}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <p>
                    Participants and spectators praised the event for its smooth execution and
                    competitive spirit. Hashtag looks forward to organizing more engaging and
                    inclusive events in the future.
                  </p>
                </div>
              )}

              {blog.id === 'troubleshoot-at-microsoft-noida' && (
                <div className="space-y-8">
                  <p>
                    What happens when student builders take their campus prototypes directly into an
                    enterprise tech floor? At <strong>TroubleShoot Ideathon</strong>, Hashtag teams
                    spent intense hours refining problem statements, architecture diagrams, and user
                    flows before pitching live at <strong>Microsoft Office Noida</strong>.
                  </p>
                  <div className="p-6 bg-[#06b6d4] border-2 border-[#111111] shadow-pixel font-display font-bold text-xl text-[#111111]">
                    "Pitching in front of industry engineers pushes you beyond slides — every assumption gets battle-tested in real time."
                  </div>
                  <p>
                    Teams tackled challenges spanning AI accessibility, smart campus workflows, and
                    sustainable developer tooling, receiving direct feedback from mentors on
                    scalability, UX clarity, and product viability.
                  </p>
                </div>
              )}

              {blog.id === 'codetrek-and-relay-coding-recap' && (
                <div className="space-y-8">
                  <p>
                    <strong>CodeTrek &amp; Relay Coding</strong> tested more than raw syntax speed —
                    teammates had to read each other&apos;s logic mid-problem, hand off cleanly under
                    strict countdowns, and debug edge cases without breaking stride.
                  </p>
                  <div className="p-6 bg-[#a3e635] border-2 border-[#111111] shadow-pixel font-display font-bold text-xl text-[#111111]">
                    "Readable variable names stop being optional when your partner inherits your terminal after 5 minutes."
                  </div>
                  <p>
                    From beginner-friendly warmups to knockout algorithmic rounds, the arena proved
                    that collaborative problem-solving brings out sharper code than solo grinding.
                  </p>
                </div>
              )}

              {blog.id === 'designing-brands-and-bold-ideas' && (
                <div className="space-y-8">
                  <p>
                    At Hashtag, visuals are never an afterthought. Through <strong>Brand Brawl</strong>{' '}
                    and <strong>IdeaUtsav</strong>, student designers and product thinkers teamed up
                    to craft complete brand identities, interfaces, and pitch stories under tight
                    deadlines.
                  </p>
                  <div className="p-6 bg-[#c084fc] border-2 border-[#111111] shadow-pixel font-display font-bold text-xl text-[#111111]">
                    "Great design turns a technical idea into something people instantly feel and remember."
                  </div>
                  <p>
                    Participants experimented with typography, bold retro aesthetics, component systems,
                    and live storytelling — proving how closely engineering and creative craft belong
                    together.
                  </p>
                </div>
              )}

              {blog.id === 'behind-the-scenes-event-craft' && (
                <div className="space-y-8">
                  <p>
                    Every workshop, coding sprint, or fest starts weeks earlier in late-night
                    planning calls, sponsorship outreach, design reviews, and technical dry runs.
                    Across 5 wings, <strong>24+ Hashtag crew members</strong> coordinate every detail.
                  </p>
                  <div className="p-6 bg-[#e5ff00] border-2 border-[#111111] shadow-pixel font-display font-bold text-xl text-[#111111]">
                    "Organizing an event teaches project management, leadership, and crisis-solving faster than any lecture."
                  </div>
                  <p>
                    Whether welcoming freshers at their very first hackathon or hosting partner
                    sessions, the organizing crew builds the stage where campus ideas come alive.
                  </p>
                </div>
              )}
            </article>

            <footer className="mt-14 pt-8 border-t-2 border-[#111111]/15 text-center">
              <Link to="/blogs" className="btn-primary text-xs">
                Browse more stories →
              </Link>
            </footer>
          </div>
        </div>
      </div>
    </div>
  )
}
