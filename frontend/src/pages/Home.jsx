import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { eventsAPI } from '../utils/api';
import EventCard from '../components/events/EventCard';

const STATS = [
  { value: '50+',   label: 'Colleges' },
  { value: '500+',  label: 'Events Hosted' },
  { value: '10K+',  label: 'Students' },
  { value: '₹50L+', label: 'Prize Pool' },
];

const FEATURES = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
      </svg>
    ),
    title: 'Event Discovery',
    desc: 'Browse hackathons, workshops, seminars and cultural events from colleges across the nation.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
      </svg>
    ),
    title: 'Easy Registration',
    desc: 'Register solo or form teams with a single click. Track all your event registrations in one place.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
      </svg>
    ),
    title: 'College Portal',
    desc: 'College admins can create, manage and promote events. Get real-time registration analytics.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
      </svg>
    ),
    title: 'Smart Approvals',
    desc: 'Super admins moderate event listings ensuring quality events reach the right students.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>
      </svg>
    ),
    title: 'Live Analytics',
    desc: 'Track registrations, attendance, and event performance with beautiful real-time dashboards.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/>
      </svg>
    ),
    title: 'Hackathon Hub',
    desc: 'Submit projects, form teams, and get scored — everything a hackathon needs, built in.',
  },
];

/* ─── Shared Tailwind class fragments ─────────────────────────────────────── */
const glass =
  'bg-white/10 border border-white/20 backdrop-blur-md shadow-[0_8px_32px_rgba(31,38,135,0.37),inset_0_4px_8px_rgba(255,255,255,0.08)]';

const btnPrimary =
  'inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#64ffda] text-slate-900 font-semibold text-sm tracking-wide transition-all duration-200 hover:bg-[#4de8c4] hover:shadow-[0_0_20px_rgba(100,255,218,0.4)] active:scale-95';

const btnSecondary =
  'inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/20 text-white/80 font-medium text-sm tracking-wide transition-all duration-200 hover:bg-white/10 hover:text-white active:scale-95';

/* ─── Component ───────────────────────────────────────────────────────────── */
const Home = () => {
  const [featuredEvents, setFeaturedEvents] = useState([]);

  useEffect(() => {
    eventsAPI
      .getAll({ limit: 3, sort: 'created_at', upcoming: true })
      .then(r => setFeaturedEvents(r.data.events))
      .catch(() => {});
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white font-['Poppins',sans-serif] antialiased">

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden min-h-screen flex items-center">

        {/* Background decoration */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Orbs */}
          <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-[#64ffda]/10 blur-[120px]" />
          <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] rounded-full bg-indigo-500/10 blur-[120px]" />
          {/* Subtle grid */}
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                'linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
          />
        </div>

        <div className="relative z-10 container mx-auto px-6 lg:px-8 py-28 flex flex-col items-center text-center gap-8">

          {/* Badge */}
          <span
            className={`${glass} text-[#64ffda] text-xs font-semibold tracking-widest uppercase px-4 py-2 rounded-full animate-[fadeUp_0.6s_ease_both]`}
          >
            India's #1 College Event Platform
          </span>

          {/* Heading */}
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight text-white animate-[fadeUp_0.6s_0.1s_ease_both]"
            style={{ animationFillMode: 'both' }}
          >
            Discover &amp; Participate in{' '}
            <br className="hidden sm:block" />
            <span
              className="text-transparent bg-clip-text"
              style={{
                backgroundImage: 'linear-gradient(135deg, #64ffda 0%, #38bdf8 100%)',
              }}
            >
              College Events
            </span>
          </h1>

          {/* Subtitle */}
          <p
            className="max-w-2xl text-base sm:text-lg text-white/60 leading-relaxed animate-[fadeUp_0.6s_0.2s_ease_both]"
            style={{ animationFillMode: 'both' }}
          >
            From hackathons to cultural festivals — find, register and compete in events from top
            colleges. Organizers can post, manage and grow their events with ease.
          </p>

          {/* CTA buttons */}
          <div
            className="flex flex-wrap gap-4 justify-center animate-[fadeUp_0.6s_0.3s_ease_both]"
            style={{ animationFillMode: 'both' }}
          >
            <Link to="/events" className={btnPrimary}>
              Explore Events
              <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4"><path fillRule="evenodd" d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z" clipRule="evenodd"/></svg>
            </Link>
            <Link to="/register" className={btnSecondary}>
              Join Free
            </Link>
          </div>

          {/* Stats */}
          <div
            className={`${glass} grid grid-cols-2 sm:grid-cols-4 gap-px rounded-2xl overflow-hidden mt-4 animate-[fadeUp_0.6s_0.4s_ease_both] w-full max-w-2xl`}
            style={{ animationFillMode: 'both' }}
          >
            {STATS.map((s, i) => (
              <div
                key={i}
                className="flex flex-col items-center py-5 px-4 bg-white/5 hover:bg-white/10 transition-colors duration-200"
              >
                <span
                  className="text-2xl font-bold tracking-tight"
                  style={{ color: '#64ffda' }}
                >
                  {s.value}
                </span>
                <span className="text-xs text-white/50 font-medium tracking-wider uppercase mt-1">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Events ───────────────────────────────────────────────── */}
      {featuredEvents.length > 0 && (
        <section className="py-24 px-6 lg:px-8">
          <div className="container mx-auto">
            <div className="flex items-end justify-between mb-12">
              <div>
                <h2 className="text-3xl font-bold text-white tracking-tight">Upcoming Events</h2>
                <p className="text-white/50 mt-2 text-sm">Don't miss out on these exciting opportunities</p>
              </div>
              <Link to="/events" className={btnSecondary + ' text-xs px-4 py-2'}>
                View All
                <svg viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5"><path fillRule="evenodd" d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z" clipRule="evenodd"/></svg>
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredEvents.map(e => (
                <EventCard key={e.id} event={e} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Features ─────────────────────────────────────────────────────── */}
      <section className="py-24 px-6 lg:px-8 relative overflow-hidden">
        {/* background orb */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-indigo-600/5 blur-[140px] pointer-events-none" />

        <div className="container mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white tracking-tight">Everything You Need</h2>
            <p className="text-white/50 mt-2 text-sm max-w-md mx-auto">
              A complete ecosystem for college event management
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map((f, i) => (
              <div
                key={i}
                className={`${glass} rounded-2xl p-6 group hover:bg-white/15 hover:border-[#64ffda]/30 transition-all duration-300 hover:-translate-y-1`}
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                {/* Icon */}
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-5 text-[#64ffda] border border-[#64ffda]/20 bg-[#64ffda]/10 group-hover:shadow-[0_0_18px_rgba(100,255,218,0.25)] transition-shadow duration-300"
                >
                  {f.icon}
                </div>

                <h3 className="text-sm font-semibold text-white tracking-wide mb-2">
                  {f.title}
                </h3>
                <p className="text-xs text-white/50 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <section className="py-24 px-6 lg:px-8">
        <div className="container mx-auto">
          <div className={`${glass} relative overflow-hidden rounded-3xl p-12 text-center`}>
            {/* Orb inside card */}
            <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[#64ffda]/10 blur-[80px] pointer-events-none" />

            {/* Thin teal top border accent */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-px bg-gradient-to-r from-transparent via-[#64ffda]/60 to-transparent" />

            <h2 className="relative z-10 text-3xl font-bold text-white tracking-tight mb-3">
              Ready to start your journey?
            </h2>
            <p className="relative z-10 text-white/50 text-sm mb-8">
              Join thousands of students and colleges on SmartEvents
            </p>
            <div className="relative z-10 flex flex-wrap gap-4 justify-center">
              <Link to="/register" className={btnPrimary}>
                Get Started Free
              </Link>
              <Link to="/events" className={btnSecondary}>
                Browse Events
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Keyframes (injected once) ────────────────────────────────────── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default Home;