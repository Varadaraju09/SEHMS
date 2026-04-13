import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { adminAPI, eventsAPI } from '../utils/api';
import { formatDate, formatRelative } from '../utils/helpers';

/*
  Google Fonts — add to index.html:
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
*/

const TABS = [
  {
    key: 'overview',
    label: 'Overview',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
        <rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
      </svg>
    ),
  },
  {
    key: 'events',
    label: 'Events',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/>
        <line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
      </svg>
    ),
  },
  {
    key: 'users',
    label: 'Users',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
  },
  {
    key: 'colleges',
    label: 'Colleges',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
        <polyline points="9 22 9 12 15 12 15 22"/>
      </svg>
    ),
  },
];

/* ─── Stat card icons ────────────────────────────────────────────────────── */
const StatIcons = {
  users: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
      <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
    </svg>
  ),
  events: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/>
      <line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
    </svg>
  ),
  approved: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  ),
  pending: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
    </svg>
  ),
  registrations: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
    </svg>
  ),
  colleges: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
      <polyline points="9 22 9 12 15 12 15 22"/>
    </svg>
  ),
};

/* ─── Shared classes ─────────────────────────────────────────────────────── */
const glass =
  'bg-white/10 border border-white/20 backdrop-blur-md shadow-[0_8px_32px_rgba(31,38,135,0.37),inset_0_4px_8px_rgba(255,255,255,0.08)]';

const glassSubtle =
  'bg-white/5 border border-white/10 backdrop-blur-sm';

const btnPrimary =
  'inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#64ffda] text-slate-900 font-semibold text-xs tracking-wide transition-all duration-200 hover:bg-[#4de8c4] hover:shadow-[0_0_20px_rgba(100,255,218,0.4)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.99]';

const btnSecondary =
  'inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-white/15 text-white/70 text-xs font-medium tracking-wide transition-all duration-200 hover:bg-white/10 hover:text-white';

const btnDanger =
  'inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-red-400/20 text-red-400 text-xs font-medium tracking-wide transition-all duration-200 hover:bg-red-400/10 hover:border-red-400/40';

const btnSuccess =
  'inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#64ffda]/20 text-[#64ffda] text-xs font-medium tracking-wide transition-all duration-200 hover:bg-[#64ffda]/10 hover:border-[#64ffda]/40';

/* ─── Status badge ───────────────────────────────────────────────────────── */
const StatusBadge = ({ status }) => {
  const map = {
    approved:  'border-[#64ffda]/30 text-[#64ffda] bg-[#64ffda]/10',
    pending:   'border-amber-400/30 text-amber-400 bg-amber-400/10',
    rejected:  'border-red-400/30 text-red-400 bg-red-400/10',
    active:    'border-[#64ffda]/30 text-[#64ffda] bg-[#64ffda]/10',
    inactive:  'border-white/15 text-white/40 bg-white/5',
    super_admin:    'border-indigo-400/30 text-indigo-300 bg-indigo-400/10',
    college_admin:  'border-sky-400/30 text-sky-300 bg-sky-400/10',
    student:        'border-white/15 text-white/50 bg-white/5',
    hackathon:  'border-purple-400/30 text-purple-300 bg-purple-400/10',
    workshop:   'border-sky-400/30 text-sky-300 bg-sky-400/10',
    cultural:   'border-pink-400/30 text-pink-300 bg-pink-400/10',
    seminar:    'border-amber-400/30 text-amber-300 bg-amber-400/10',
  };
  const cls = map[status] || 'border-white/15 text-white/40 bg-white/5';
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-medium tracking-wide border capitalize ${cls}`}>
      {status?.replace('_', ' ')}
    </span>
  );
};

/* ─── Loading spinner ────────────────────────────────────────────────────── */
const Spinner = ({ size = 48 }) => (
  <div
    className="rounded-full border-2 border-white/10 border-t-[#64ffda] animate-spin flex-shrink-0"
    style={{ width: size, height: size }}
  />
);

/* ─── AdminPanel ─────────────────────────────────────────────────────────── */
const AdminPanel = () => {
  const [tab, setTab]             = useState('overview');
  const [dashboard, setDashboard] = useState(null);
  const [users, setUsers]         = useState([]);
  const [loading, setLoading]     = useState(true);
  const [userSearch, setUserSearch] = useState('');

  useEffect(() => { loadDashboard(); }, []);

  const loadDashboard = async () => {
    setLoading(true);
    try {
      const { data } = await adminAPI.getDashboard();
      setDashboard(data);
    } catch { toast.error('Failed to load dashboard'); }
    finally { setLoading(false); }
  };

  const loadUsers = async (search = '') => {
    try {
      const { data } = await adminAPI.getUsers({ search, limit: 50 });
      setUsers(data.users);
    } catch {}
  };

  useEffect(() => {
    if (tab === 'users') loadUsers(userSearch);
  }, [tab, userSearch]);

  const approveEvent = async (id) => {
    try {
      await eventsAPI.updateStatus(id, 'approved');
      toast.success('Event approved');
      loadDashboard();
    } catch { toast.error('Failed'); }
  };

  const rejectEvent = async (id) => {
    try {
      await eventsAPI.updateStatus(id, 'rejected');
      toast.success('Event rejected');
      loadDashboard();
    } catch { toast.error('Failed'); }
  };

  const toggleUser = async (id) => {
    try {
      await adminAPI.toggleUser(id);
      toast.success('User status updated');
      loadUsers(userSearch);
    } catch { toast.error('Failed'); }
  };

  if (loading) return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center">
      <Spinner size={44} />
    </div>
  );

  const { stats, recentEvents, eventsByType, pendingEventsList } = dashboard || {};

  const STAT_CARDS = [
    { label: 'Total Users',         value: stats?.totalUsers,         icon: StatIcons.users,         accent: 'text-sky-300',    ring: 'border-sky-400/20 bg-sky-400/10' },
    { label: 'Total Events',        value: stats?.totalEvents,        icon: StatIcons.events,        accent: 'text-indigo-300', ring: 'border-indigo-400/20 bg-indigo-400/10' },
    { label: 'Approved Events',     value: stats?.approvedEvents,     icon: StatIcons.approved,      accent: 'text-[#64ffda]',  ring: 'border-[#64ffda]/20 bg-[#64ffda]/10' },
    { label: 'Pending Approval',    value: stats?.pendingEvents,      icon: StatIcons.pending,       accent: 'text-amber-400',  ring: 'border-amber-400/20 bg-amber-400/10' },
    { label: 'Registrations',       value: stats?.totalRegistrations, icon: StatIcons.registrations, accent: 'text-purple-300', ring: 'border-purple-400/20 bg-purple-400/10' },
    { label: 'Active Colleges',     value: stats?.totalColleges,      icon: StatIcons.colleges,      accent: 'text-pink-300',   ring: 'border-pink-400/20 bg-pink-400/10' },
  ];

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

      <div className="relative z-10 container mx-auto px-6 lg:px-8 py-10 max-w-7xl">

        {/* Page header */}
        <div className="flex items-start justify-between mb-10">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#64ffda] mb-2">
              System Management
            </p>
            <h1 className="text-3xl font-bold text-white tracking-tight">Admin Panel</h1>
            <p className="text-white/50 text-sm mt-1">System overview and management</p>
          </div>
          <Link to="/events/create" className={btnPrimary}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            Create Event
          </Link>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 p-1.5 rounded-xl bg-white/5 border border-white/10 mb-8 w-fit">
          {TABS.map(t => {
            const active = tab === t.key;
            return (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className={`relative flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium tracking-wide transition-all duration-200 ${
                  active
                    ? 'bg-[#64ffda] text-slate-900 shadow-[0_0_14px_rgba(100,255,218,0.25)]'
                    : 'text-white/50 hover:text-white hover:bg-white/8'
                }`}
              >
                {t.icon}
                {t.label}
                {t.key === 'events' && stats?.pendingEvents > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-amber-400 text-slate-900 text-[9px] font-bold flex items-center justify-center leading-none">
                    {stats.pendingEvents}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* ── Overview ──────────────────────────────────────────────────── */}
        {tab === 'overview' && stats && (
          <div className="space-y-6">

            {/* Stat cards */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {STAT_CARDS.map((s, i) => (
                <div key={i} className={`${glassSubtle} rounded-2xl p-5 flex flex-col gap-3`}>
                  <div className={`w-9 h-9 rounded-xl border flex items-center justify-center ${s.ring} ${s.accent}`}>
                    {s.icon}
                  </div>
                  <div>
                    <div className={`text-2xl font-bold ${s.accent}`}>{s.value ?? '—'}</div>
                    <div className="text-[11px] text-white/40 font-medium mt-0.5">{s.label}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Charts row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

              {/* Events by type */}
              <div className={`${glassSubtle} rounded-2xl p-6`}>
                <h3 className="text-sm font-semibold text-white tracking-wide mb-5">Events by Type</h3>
                <div className="space-y-3.5">
                  {(eventsByType || []).map((t, i) => {
                    const maxCount = Math.max(...(eventsByType || []).map(x => x.count), 1);
                    const pct = Math.round((t.count / maxCount) * 100);
                    return (
                      <div key={i} className="flex items-center gap-3">
                        <div className="w-24 text-[11px] text-white/50 truncate capitalize">{t.event_type}</div>
                        <div className="flex-1 h-1.5 rounded-full bg-white/8 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-[#64ffda] transition-all duration-500"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <div className="w-6 text-right text-[11px] text-white/50">{t.count}</div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Recent events */}
              <div className={`${glassSubtle} rounded-2xl p-6`}>
                <h3 className="text-sm font-semibold text-white tracking-wide mb-5">Recent Events</h3>
                <div className="space-y-3">
                  {(recentEvents || []).map(e => (
                    <div key={e.id} className="flex items-start justify-between gap-3 py-2.5 border-b border-white/6 last:border-0">
                      <div className="min-w-0">
                        <div className="text-sm text-white/90 font-medium truncate">{e.title}</div>
                        <div className="text-[11px] text-white/40 mt-0.5">{e.college_name} · {formatDate(e.start_date)}</div>
                      </div>
                      <StatusBadge status={e.status} />
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        )}

        {/* ── Events ────────────────────────────────────────────────────── */}
        {tab === 'events' && (
          <div className="space-y-4">
            {(pendingEventsList || []).length === 0 ? (
              <div className={`${glassSubtle} rounded-2xl p-16 flex flex-col items-center gap-3 text-center`}>
                <div className="w-12 h-12 rounded-full border border-[#64ffda]/20 bg-[#64ffda]/10 flex items-center justify-center text-[#64ffda]">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
                <h3 className="text-white font-semibold">No pending events</h3>
                <p className="text-white/40 text-sm">All events have been reviewed</p>
              </div>
            ) : (
              <>
                <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-white/30 mb-5">
                  Pending Approval ({pendingEventsList.length})
                </p>
                {pendingEventsList.map(e => (
                  <div key={e.id} className={`${glassSubtle} rounded-2xl p-6 flex flex-col sm:flex-row sm:items-start gap-5`}>
                    <div className="flex-1 min-w-0 space-y-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        <StatusBadge status={e.event_type} />
                        <span className="text-[11px] text-white/35">by {e.organizer}</span>
                      </div>
                      <h3 className="text-base font-semibold text-white">{e.title}</h3>
                      <div className="flex flex-wrap gap-x-4 gap-y-1">
                        {[
                          { icon: <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>, text: e.college_name },
                          { icon: <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>, text: formatDate(e.start_date) },
                          { icon: <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>, text: e.is_online ? 'Online' : e.venue },
                          { icon: <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>, text: `Submitted ${formatRelative(e.created_at)}` },
                        ].map((m, i) => (
                          <div key={i} className="flex items-center gap-1.5 text-[11px] text-white/40">
                            <span className="text-white/25">{m.icon}</span>
                            {m.text}
                          </div>
                        ))}
                      </div>
                      {e.description && (
                        <p className="text-[12px] text-white/40 leading-relaxed line-clamp-2">
                          {e.description.substring(0, 150)}…
                        </p>
                      )}
                    </div>
                    <div className="flex sm:flex-col gap-2 flex-shrink-0">
                      <Link to={`/events/${e.id}`} className={btnSecondary}>View Details</Link>
                      <button className={btnSuccess} onClick={() => approveEvent(e.id)}>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                        Approve
                      </button>
                      <button className={btnDanger} onClick={() => rejectEvent(e.id)}>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                        Reject
                      </button>
                    </div>
                  </div>
                ))}
              </>
            )}
          </div>
        )}

        {/* ── Users ─────────────────────────────────────────────────────── */}
        {tab === 'users' && (
          <div className="space-y-4">

            {/* Search bar */}
            <div className="relative max-w-sm">
              <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              </div>
              <input
                type="text"
                placeholder="Search by name, email, student ID…"
                value={userSearch}
                onChange={e => setUserSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm font-light placeholder:text-white/25 focus:outline-none focus:border-[#64ffda]/50 focus:shadow-[0_0_0_3px_rgba(100,255,218,0.1)] transition-all duration-200"
              />
            </div>

            {/* Table */}
            <div className={`${glassSubtle} rounded-2xl overflow-hidden`}>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-white/8">
                      {['User', 'Role', 'College', 'Student ID', 'Joined', 'Status', 'Action'].map(h => (
                        <th key={h} className="px-5 py-3.5 text-left text-[10px] font-semibold tracking-[0.15em] uppercase text-white/30 whitespace-nowrap">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {users.map(u => (
                      <tr key={u.id} className="border-b border-white/5 last:border-0 hover:bg-white/4 transition-colors duration-150">
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-[#64ffda]/10 border border-[#64ffda]/20 flex items-center justify-center text-[#64ffda] text-xs font-semibold flex-shrink-0">
                              {u.name?.charAt(0).toUpperCase()}
                            </div>
                            <div>
                              <div className="text-sm text-white/90 font-medium">{u.name}</div>
                              <div className="text-[11px] text-white/35">{u.email}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-3.5"><StatusBadge status={u.role} /></td>
                        <td className="px-5 py-3.5 text-[12px] text-white/40">{u.college_name || '—'}</td>
                        <td className="px-5 py-3.5 text-[12px] text-white/40 font-mono">{u.student_id || '—'}</td>
                        <td className="px-5 py-3.5 text-[12px] text-white/40">{formatDate(u.created_at)}</td>
                        <td className="px-5 py-3.5">
                          <StatusBadge status={u.is_active ? 'active' : 'inactive'} />
                        </td>
                        <td className="px-5 py-3.5">
                          <button
                            onClick={() => toggleUser(u.id)}
                            className={u.is_active ? btnDanger : btnSuccess}
                          >
                            {u.is_active ? 'Deactivate' : 'Activate'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {users.length === 0 && (
                  <div className="py-16 flex flex-col items-center gap-3 text-center">
                    <div className="w-10 h-10 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-white/25">
                      {StatIcons.users}
                    </div>
                    <p className="text-white/40 text-sm">No users found</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ── Colleges ──────────────────────────────────────────────────── */}
        {tab === 'colleges' && (
          <div>
            <div className={`${glassSubtle} rounded-2xl p-7 flex items-center justify-between gap-6`}>
              <div>
                <h3 className="text-base font-semibold text-white mb-1">College Management</h3>
                <p className="text-sm text-white/40">Add, edit, and manage colleges on the platform</p>
              </div>
              <Link to="/admin/colleges" className={btnPrimary}>
                Manage Colleges
                <svg width="13" height="13" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z" clipRule="evenodd"/></svg>
              </Link>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default AdminPanel;