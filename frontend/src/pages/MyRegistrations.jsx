import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { registrationsAPI } from '../utils/api';
import { formatDateTime, getEventTypeLabel, buildImageUrl } from '../utils/helpers';

/*
  Google Fonts — add to index.html:
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
*/

/* ─── SVG Icons ──────────────────────────────────────────────────────────── */
const IconCalendar = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/>
    <line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
  </svg>
);
const IconLocation = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
  </svg>
);
const IconCollege = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
    <polyline points="9 22 9 12 15 12 15 22"/>
  </svg>
);
const IconTeam = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
);
const IconCheck = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);
const IconArrow = () => (
  <svg width="13" height="13" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z" clipRule="evenodd"/>
  </svg>
);
const IconClipboard = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/>
    <rect x="9" y="3" width="6" height="4" rx="1"/>
  </svg>
);

/* ─── Shared classes ─────────────────────────────────────────────────────── */
const glassSubtle = 'bg-white/5 border border-white/10 backdrop-blur-sm';

const btnPrimary =
  'inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#64ffda] text-slate-900 font-semibold text-xs tracking-wide transition-all duration-200 hover:bg-[#4de8c4] hover:shadow-[0_0_20px_rgba(100,255,218,0.4)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.99]';

const btnSecondary =
  'inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-white/15 text-white/70 text-xs font-medium tracking-wide transition-all duration-200 hover:bg-white/10 hover:text-white';

const btnDanger =
  'inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-red-400/20 text-red-400 text-xs font-medium tracking-wide transition-all duration-200 hover:bg-red-400/10 hover:border-red-400/40 active:scale-[0.98]';

/* ─── Status / type badge ────────────────────────────────────────────────── */
const Badge = ({ type, label }) => {
  const map = {
    confirmed:   'border-[#64ffda]/30 text-[#64ffda] bg-[#64ffda]/10',
    waitlisted:  'border-amber-400/30 text-amber-400 bg-amber-400/10',
    cancelled:   'border-red-400/30 text-red-400 bg-red-400/10',
    ended:       'border-white/15 text-white/30 bg-white/5',
    hackathon:   'border-purple-400/30 text-purple-300 bg-purple-400/10',
    workshop:    'border-sky-400/30 text-sky-300 bg-sky-400/10',
    seminar:     'border-amber-400/30 text-amber-300 bg-amber-400/10',
    cultural:    'border-pink-400/30 text-pink-300 bg-pink-400/10',
    sports:      'border-green-400/30 text-green-300 bg-green-400/10',
    tech_talk:   'border-indigo-400/30 text-indigo-300 bg-indigo-400/10',
    competition: 'border-orange-400/30 text-orange-300 bg-orange-400/10',
    other:       'border-white/15 text-white/40 bg-white/5',
  };
  const cls = map[type] || 'border-white/15 text-white/40 bg-white/5';
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-medium tracking-wide border capitalize ${cls}`}>
      {label || type}
    </span>
  );
};

/* ─── Spinner ────────────────────────────────────────────────────────────── */
const Spinner = ({ size = 44 }) => (
  <div
    className="rounded-full border-2 border-white/10 border-t-[#64ffda] animate-spin"
    style={{ width: size, height: size }}
  />
);

/* ─── Event type fallback banner ─────────────────────────────────────────── */
const TypeInitial = ({ eventType }) => {
  const map = {
    hackathon:   { bg: 'bg-purple-400/10 border-purple-400/20', text: 'text-purple-300' },
    workshop:    { bg: 'bg-sky-400/10 border-sky-400/20',       text: 'text-sky-300' },
    seminar:     { bg: 'bg-amber-400/10 border-amber-400/20',   text: 'text-amber-300' },
    cultural:    { bg: 'bg-pink-400/10 border-pink-400/20',     text: 'text-pink-300' },
    sports:      { bg: 'bg-green-400/10 border-green-400/20',   text: 'text-green-300' },
    tech_talk:   { bg: 'bg-indigo-400/10 border-indigo-400/20', text: 'text-indigo-300' },
    competition: { bg: 'bg-orange-400/10 border-orange-400/20', text: 'text-orange-300' },
  };
  const style = map[eventType] || { bg: 'bg-white/5 border-white/10', text: 'text-white/30' };
  return (
    <div className={`w-full h-full flex items-center justify-center border rounded-xl text-xl font-bold ${style.bg} ${style.text}`}>
      {eventType?.charAt(0).toUpperCase() ?? 'E'}
    </div>
  );
};

/* ─── MyRegistrations ────────────────────────────────────────────────────── */
const MyRegistrations = () => {
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading]             = useState(true);
  const [filter, setFilter]               = useState('all');

  useEffect(() => {
    registrationsAPI.getMyRegistrations()
      .then(r => setRegistrations(r.data.registrations))
      .catch(() => toast.error('Failed to load registrations'))
      .finally(() => setLoading(false));
  }, []);

  const handleCancel = async (id, eventTitle) => {
    if (!window.confirm(`Cancel registration for "${eventTitle}"?`)) return;
    try {
      await registrationsAPI.cancel(id);
      setRegistrations(prev =>
        prev.map(r => r.id === id ? { ...r, registration_status: 'cancelled' } : r)
      );
      toast.success('Registration cancelled');
    } catch { toast.error('Failed to cancel'); }
  };

  const filtered =
    filter === 'all' ? registrations : registrations.filter(r => r.registration_status === filter);

  const stats = {
    total:     registrations.length,
    confirmed: registrations.filter(r => r.registration_status === 'confirmed').length,
    upcoming:  registrations.filter(r =>
      new Date(r.start_date) > new Date() && r.registration_status === 'confirmed'
    ).length,
  };

  const STAT_CARDS = [
    { label: 'Total Registered', value: stats.total,     accent: 'text-sky-300',   ring: 'border-sky-400/20 bg-sky-400/10' },
    { label: 'Confirmed',        value: stats.confirmed,  accent: 'text-[#64ffda]', ring: 'border-[#64ffda]/20 bg-[#64ffda]/10' },
    { label: 'Upcoming',         value: stats.upcoming,   accent: 'text-amber-400', ring: 'border-amber-400/20 bg-amber-400/10' },
  ];

  const FILTER_OPTIONS = ['all', 'confirmed', 'waitlisted', 'cancelled'];

  if (loading) return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center">
      <Spinner />
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-950 font-['Poppins',sans-serif] antialiased relative overflow-x-hidden">

      {/* Ambient background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute -top-40 -left-32 w-[500px] h-[500px] rounded-full bg-[#64ffda]/8 blur-[130px]" />
        <div className="absolute -bottom-32 -right-24 w-[440px] h-[440px] rounded-full bg-indigo-500/8 blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.3) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.3) 1px,transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
      </div>

      <div className="relative z-10 container mx-auto px-6 lg:px-8 py-10 max-w-5xl">

        {/* Page header */}
        <div className="flex items-start justify-between mb-10">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#64ffda] mb-2">
              Student Dashboard
            </p>
            <h1 className="text-3xl font-bold text-white tracking-tight">My Registrations</h1>
            <p className="text-white/50 text-sm mt-1">Track all your event registrations</p>
          </div>
          <Link to="/events" className={btnPrimary}>
            Browse Events
            <IconArrow />
          </Link>
        </div>

        {/* ── Stat cards ───────────────────────────────────────────────── */}
        <div className="grid grid-cols-3 gap-4 mb-7">
          {STAT_CARDS.map((s, i) => (
            <div key={i} className={`${glassSubtle} rounded-2xl p-5 flex flex-col gap-3`}>
              <div className={`w-8 h-8 rounded-xl border flex items-center justify-center text-xs font-bold ${s.ring} ${s.accent}`}>
                {s.value}
              </div>
              <div>
                <div className={`text-2xl font-bold ${s.accent}`}>{s.value}</div>
                <div className="text-[11px] text-white/40 font-medium mt-0.5">{s.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* ── Filter pills ─────────────────────────────────────────────── */}
        <div className="flex gap-1.5 p-1 rounded-xl bg-white/5 border border-white/10 w-fit mb-6">
          {FILTER_OPTIONS.map(f => {
            const active = filter === f;
            return (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-1.5 rounded-lg text-[11px] font-medium tracking-wide capitalize transition-all duration-200 ${
                  active
                    ? 'bg-[#64ffda] text-slate-900 shadow-[0_0_10px_rgba(100,255,218,0.2)]'
                    : 'text-white/40 hover:text-white hover:bg-white/8'
                }`}
              >
                {f}
              </button>
            );
          })}
        </div>

        {/* ── Empty state ──────────────────────────────────────────────── */}
        {filtered.length === 0 ? (
          <div className={`${glassSubtle} rounded-2xl py-20 flex flex-col items-center gap-4 text-center`}>
            <div className="w-12 h-12 rounded-2xl border border-white/10 bg-white/5 flex items-center justify-center text-white/20">
              <IconClipboard />
            </div>
            <div>
              <h3 className="text-white font-semibold mb-1">
                {filter === 'all' ? "You haven't registered for any events yet" : `No ${filter} registrations`}
              </h3>
              <p className="text-white/40 text-sm">Browse and register for upcoming events</p>
            </div>
            <Link to="/events" className={btnPrimary + ' mt-1'}>
              Explore Events
              <IconArrow />
            </Link>
          </div>
        ) : (
          /* ── Registration list ─────────────────────────────────────── */
          <div className="flex flex-col gap-3">
            {filtered.map(reg => {
              const bannerUrl  = buildImageUrl(reg.banner_url);
              const isUpcoming = new Date(reg.start_date) > new Date();

              return (
                <div
                  key={reg.id}
                  className={`${glassSubtle} rounded-2xl p-4 flex gap-4 items-center transition-all duration-200 hover:border-white/20 hover:bg-white/8`}
                >
                  {/* Banner / fallback */}
                  <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                    {bannerUrl ? (
                      <img
                        src={bannerUrl}
                        alt={reg.event_title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <TypeInitial eventType={reg.event_type} />
                    )}
                  </div>

                  {/* Main info */}
                  <div className="flex-1 min-w-0">
                    {/* Badges row */}
                    <div className="flex items-center gap-1.5 flex-wrap mb-2">
                      <Badge type={reg.event_type} label={getEventTypeLabel(reg.event_type)} />
                      <Badge type={reg.registration_status} />
                      {!isUpcoming && <Badge type="ended" label="Ended" />}
                      {reg.check_in_status && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-medium border border-[#64ffda]/30 text-[#64ffda] bg-[#64ffda]/10">
                          <IconCheck />
                          Checked In
                        </span>
                      )}
                    </div>

                    {/* Title */}
                    <h3 className="text-sm font-semibold text-white leading-snug mb-2 truncate">
                      {reg.event_title}
                    </h3>

                    {/* Meta row */}
                    <div className="flex flex-wrap gap-x-4 gap-y-1">
                      {[
                        { icon: <IconCalendar />, text: formatDateTime(reg.start_date) },
                        { icon: <IconLocation />, text: reg.venue || 'Online' },
                        { icon: <IconCollege />,  text: reg.college_name },
                        ...(reg.team_name ? [{ icon: <IconTeam />, text: `Team: ${reg.team_name}` }] : []),
                      ].map((m, i) => (
                        <div key={i} className="flex items-center gap-1.5 text-[11px] text-white/40">
                          <span className="text-white/20">{m.icon}</span>
                          {m.text}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col gap-2 flex-shrink-0 items-end">
                    <Link to={`/events/${reg.event_id}`} className={btnSecondary}>
                      View Event
                    </Link>
                    {reg.registration_status === 'confirmed' && isUpcoming && (
                      <button
                        className={btnDanger}
                        onClick={() => handleCancel(reg.id, reg.event_title)}
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyRegistrations;