import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, ExternalLink, Calendar, MapPin, Clock, Users, Trophy, Target, Globe } from 'lucide-react'
import { EVENTS } from '../constants/data'

export default function EventDetail(): JSX.Element {
  const { id } = useParams<{ id: string }>()
  const event = EVENTS.find((e) => e.id === id)

  if (!event) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-24 px-4">
        <div className="xp-window p-8 bg-[#faf7ee] text-[#111111] text-center max-w-md">
          <h1 className="text-3xl font-display font-bold mb-4">Event Not Found</h1>
          <Link to="/events" className="btn-primary text-xs">
            Return to Events
          </Link>
        </div>
      </div>
    )
  }

  const isDetailed = !!(event.timeline || event.tracks || event.prizes)

  return (
    <div className="min-h-screen pt-28 pb-20 px-4 sm:px-6 md:px-8 relative overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-6xl mx-auto"
      >
        <Link
          to="/events"
          className="xp-bevel-btn inline-flex items-center gap-2 text-xs font-bold uppercase mb-8 px-4 py-2"
        >
          <ArrowLeft size={14} />
          <span>Back to Events</span>
        </Link>

        {isDetailed ? (
          <div className="space-y-10">
            {/* ── Top Header Window ────────────────────────────────── */}
            <div className="xp-window">
              <div className="xp-titlebar">
                <span className="font-display text-xs font-bold uppercase">
                  {event.title}
                </span>
                <div className="flex gap-1">
                  <span className="xp-win-ctrl w-4 h-4 text-[9px]">_</span>
                  <span className="xp-win-ctrl xp-win-ctrl-close w-4 h-4 text-[9px]">×</span>
                </div>
              </div>

              <div className="p-6 sm:p-8 lg:p-10 bg-[#3b1f7a] halftone-dots text-white">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                  <div className="lg:col-span-4 flex justify-center">
                    <div className="event-poster-wrap w-full max-w-[220px] sm:max-w-[280px] aspect-[3/4] border-[3px] border-[#111111] shadow-pixel overflow-hidden bg-white">
                      <img src={event.poster} alt={event.title} className="w-full h-full object-cover" />
                    </div>
                  </div>

                  <div className="lg:col-span-8 space-y-6">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="px-3 py-1 bg-[#e5ff00] text-[#111111] border-2 border-[#111111] font-retro text-[10px] font-bold uppercase">
                        {event.tag}
                      </span>
                      {event.status === 'upcoming' && (
                        <span className="px-3 py-1 bg-[#ff2e93] text-white border-2 border-[#111111] font-retro text-[10px] font-bold uppercase">
                          REGISTRATION CLOSED
                        </span>
                      )}
                    </div>

                    <h1 className="text-3xl sm:text-5xl font-display font-bold text-white leading-tight drop-shadow-[3px_3px_0_#111]">
                      {event.title}
                    </h1>

                    <p className="text-text-muted font-body text-base sm:text-lg leading-relaxed max-w-2xl">
                      {event.description}
                    </p>

                    <div className="event-stats-grid grid grid-cols-2 md:grid-cols-4 gap-3 pt-2">
                      {event.duration && (
                        <div className="bg-[#faf7ee] text-[#111111] border-2 border-[#111111] p-3.5 shadow-[3px_3px_0_#111]">
                          <Clock size={16} className="text-[#6d28d9] mb-1" />
                          <span className="text-[9px] font-retro text-[#555] uppercase block">Duration</span>
                          <span className="font-display font-bold text-sm">{event.duration}</span>
                        </div>
                      )}
                      {event.venue && (
                        <div className="bg-[#faf7ee] text-[#111111] border-2 border-[#111111] p-3.5 shadow-[3px_3px_0_#111]">
                          <MapPin size={16} className="text-[#ff2e93] mb-1" />
                          <span className="text-[9px] font-retro text-[#555] uppercase block">Venue</span>
                          <span className="font-display font-bold text-sm">{event.venue}</span>
                        </div>
                      )}
                      {event.teamSize && (
                        <div className="bg-[#faf7ee] text-[#111111] border-2 border-[#111111] p-3.5 shadow-[3px_3px_0_#111]">
                          <Users size={16} className="text-[#06b6d4] mb-1" />
                          <span className="text-[9px] font-retro text-[#555] uppercase block">Team Size</span>
                          <span className="font-display font-bold text-sm">{event.teamSize}</span>
                        </div>
                      )}
                      {event.prizePool && (
                        <div className="bg-[#e5ff00] text-[#111111] border-2 border-[#111111] p-3.5 shadow-[3px_3px_0_#111]">
                          <Trophy size={16} className="text-[#111111] mb-1" />
                          <span className="text-[9px] font-retro text-[#111111] uppercase block">Prizes</span>
                          <span className="font-display font-bold text-sm">{event.prizePool}</span>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-4 pt-2">
                      {event.registerUrl && (
                        <a
                          href={event.registerUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-primary text-xs"
                        >
                          <span>REGISTRATION CLOSED</span>
                          <ExternalLink size={14} />
                        </a>
                      )}
                      {event.officialWebsite && (
                        <a
                          href={event.officialWebsite}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="xp-bevel-btn px-5 py-3 text-xs font-bold inline-flex items-center gap-2"
                        >
                          <span>OFFICIAL WEBSITE</span>
                          <Globe size={14} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ── Dashboard Grid ───────────────────────────────────── */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-10">
                {event.tracks && (
                  <div className="xp-window p-6 bg-[#faf7ee] text-[#111111]">
                    <div className="flex items-center gap-2 mb-5 pb-3 border-b-2 border-[#111111]/15">
                      <Target size={18} className="text-[#6d28d9]" />
                      <h2 className="text-sm font-retro font-bold uppercase">
                        // THEMES & TRACKS
                      </h2>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {event.tracks.map((track) => (
                        <div
                          key={track}
                          className="bg-white border-2 border-[#111111] p-3.5 shadow-[3px_3px_0_#6d28d9] font-retro text-xs font-bold text-[#111111]"
                        >
                          ▸ {track}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {event.prizes && (
                  <div className="xp-window p-6 bg-[#faf7ee] text-[#111111] space-y-5">
                    <div className="flex items-center gap-2 pb-3 border-b-2 border-[#111111]/15">
                      <Trophy size={18} className="text-[#6d28d9]" />
                      <h2 className="text-sm font-retro font-bold uppercase">
                        // PRIZES & REWARDS
                      </h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {event.prizes.slice(0, 3).map((prize, idx) => {
                        const bgs = ['bg-[#e5ff00]', 'bg-white', 'bg-[#e9d5ff]']
                        const ranks = ['1st', '2nd', '3rd']
                        return (
                          <div
                            key={prize.title}
                            className={`${bgs[idx] || 'bg-white'} border-2 border-[#111111] p-4 text-center shadow-[3px_3px_0_#111] flex flex-col justify-between min-h-[120px]`}
                          >
                            <span className="font-pixel text-[9px] text-[#6d28d9] self-end">
                              {ranks[idx]}
                            </span>
                            <div>
                              <h3 className="font-retro text-[11px] font-bold uppercase text-[#111111] mb-1">
                                {prize.title}
                              </h3>
                              <p className="font-display font-bold text-xl text-[#111111]">
                                {prize.amount}
                              </p>
                            </div>
                            <span className="text-[10px] font-mono font-bold text-[#444]">
                              {prize.winners}
                            </span>
                          </div>
                        )
                      })}
                    </div>

                    {event.prizes.length > 3 && (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {event.prizes.slice(3).map((prize) => (
                          <div
                            key={prize.title}
                            className="bg-white border-2 border-[#111111] p-4 shadow-[2px_2px_0_#111]"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <h3 className="font-retro text-[10px] font-bold uppercase">
                                {prize.title}
                              </h3>
                              <span className="text-[9px] font-mono bg-[#e5ff00] border border-[#111111] px-1.5 py-0.5 font-bold">
                                {prize.winners}
                              </span>
                            </div>
                            <p className="font-display font-bold text-lg mt-2">{prize.amount}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="lg:col-span-5 space-y-8">
                {event.timeline && (
                  <div className="xp-window p-6 bg-[#faf7ee] text-[#111111]">
                    <div className="flex items-center gap-2 mb-5 pb-3 border-b-2 border-[#111111]/15">
                      <Calendar size={18} className="text-[#6d28d9]" />
                      <h2 className="text-sm font-retro font-bold uppercase">
                        // TIMELINE & STAGES
                      </h2>
                    </div>

                    <div className="relative border-l-[3px] border-[#6d28d9] pl-5 ml-2 space-y-6">
                      {event.timeline.map((item, idx) => (
                        <div key={idx} className="relative">
                          <div className="absolute -left-[29px] top-1 w-3.5 h-3.5 bg-[#e5ff00] border-2 border-[#111111]" />
                          <div className="text-[10px] font-retro font-bold text-[#6d28d9] uppercase">
                            {item.date} • {item.location}
                          </div>
                          <h3 className="text-lg font-display font-bold text-[#111111] mt-1">
                            {item.title}
                          </h3>
                          <p className="text-xs font-body text-[#333333] leading-relaxed mt-1">
                            {item.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {event.eligibility && (
                  <div className="xp-window p-6 bg-[#e5ff00] text-[#111111]">
                    <h3 className="font-retro font-bold text-xs uppercase mb-2">
                      Eligibility & Guidelines
                    </h3>
                    <p className="font-body text-sm leading-relaxed font-medium">
                      {event.eligibility}. Make sure your team has 2-4 members before registrations close.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="xp-window">
            <div className="xp-titlebar">
              <span className="font-display text-xs font-bold uppercase">{event.title}</span>
              <span className="xp-win-ctrl xp-win-ctrl-close w-4 h-4 text-[9px]">×</span>
            </div>
            <div className="p-6 sm:p-10 bg-[#faf7ee] text-[#111111] halftone-dots-dark">
              <span className="inline-block px-3 py-1 bg-[#e5ff00] border-2 border-[#111111] font-retro text-xs font-bold uppercase mb-4">
                {event.tag}
              </span>
              <h1 className="text-3xl sm:text-5xl font-display font-bold text-[#111111] mb-6 leading-tight">
                {event.title}
              </h1>
              <div className="flex flex-wrap items-center gap-4 mb-8">
                {event.status === 'upcoming' && (
                  <span className="pill pill-live">REGISTRATION CLOSED</span>
                )}
                {event.registerUrl && event.status === 'upcoming' && (
                  <a
                    href={event.registerUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary text-xs"
                  >
                    <span>Register Now</span>
                    <ExternalLink size={14} />
                  </a>
                )}
                {event.status === 'past' && (
                  <span className="font-retro text-xs text-[#6d28d9] font-bold uppercase">
                    — Event Completed
                  </span>
                )}
              </div>
              <p className="text-lg sm:text-xl font-body text-[#222222] leading-relaxed">
                {event.description}
              </p>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  )
}
