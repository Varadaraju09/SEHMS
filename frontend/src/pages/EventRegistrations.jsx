import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { eventsAPI, registrationsAPI } from '../utils/api';
import { formatDateTime } from '../utils/helpers';
import { exportRegistrations } from '../utils/exportCSV';

/*
  Google Fonts — add to index.html:
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
*/

/* ─── SVG Icons ──────────────────────────────────────────────────────────── */
const IconSearch = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);
const IconDownload = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
    <polyline points="7 10 12 15 17 10"/>
    <line x1="12" y1="15" x2="12" y2="3"/>
  </svg>
);
const IconBack = () => (
  <svg width="13" height="13" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M17 10a.75.75 0 01-.75.75H5.612l4.158 3.96a.75.75 0 11-1.04 1.08l-5.5-5.25a.75.75 0 010-1.08l5.5-5.25a.75.75 0 111.04 1.08L5.612 9.25H16.25A.75.75 0 0117 10z" clipRule="evenodd"/>
  </svg>
);
const IconCheck = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);
const IconClipboard = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/>
    <rect x="9" y="3" width="6" height="4" rx="1"/>
  </svg>
);

/* ─── Shared classes ─────────────────────────────────────────────────────── */
const glassSubtle =
  'bg-white/5 border border-white/10 backdrop-blur-sm';

const btnSecondary =
  'inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/15 text-white/70 text-xs font-medium tracking-wide transition-all duration-200 hover:bg-white/10 hover:text-white';

const btnSuccess =
  'inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-[#64ffda]/20 text-[#64ffda] text-[11px] font-medium tracking-wide transition-all duration-200 hover:bg-[#64ffda]/10 hover:border-[#64ffda]/40 active:scale-[0.98]';

/* ─── Status badge ───────────────────────────────────────────────────────── */
const StatusBadge = ({ status }) => {
  const map = {
    confirmed:  'border-[#64ffda]/30 text-[#64ffda] bg-[#64ffda]/10',
    waitlisted: 'border-amber-400/30 text-amber-400 bg-amber-400/10',
    cancelled:  'border-red-400/30 text-red-400 bg-red-400/10',
    pending:    'border-white/15 text-white/40 bg-white/5',
  };
  const cls = map[status] || 'border-white/15 text-white/40 bg-white/5';
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-medium tracking-wide border capitalize ${cls}`}>
      {status}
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

/* ─── EventRegistrations ─────────────────────────────────────────────────── */
const EventRegistrations = () => {
  const { id } = useParams();
  const [event, setEvent]                 = useState(null);
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading]             = useState(true);
  const [search, setSearch]               = useState('');
  const [statusFilter, setStatusFilter]   = useState('all');

  useEffect(() => {
    Promise.all([eventsAPI.getOne(id), eventsAPI.getRegistrations(id)])
      .then(([evRes, regRes]) => {
        setEvent(evRes.data.event);
        setRegistrations(regRes.data.registrations);
      })
      .catch(() => toast.error('Failed to load'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleCheckIn = async (regId, name) => {
    try {
      await registrationsAPI.checkIn(regId);
      setRegistrations(prev =>
        prev.map(r => r.id === regId ? { ...r, check_in_status: true } : r)
      );
      toast.success(`${name} checked in`);
    } catch { toast.error('Check-in failed'); }
  };

  const filtered = registrations.filter(r => {
    const matchSearch =
      !search ||
      r.name.toLowerCase().includes(search.toLowerCase()) ||
      r.email.toLowerCase().includes(search.toLowerCase()) ||
      (r.student_id || '').includes(search);
    const matchStatus =
      statusFilter === 'all' || r.registration_status === statusFilter;
    return matchSearch && matchStatus;
  });

  const stats = {
    total:     registrations.length,
    confirmed: registrations.filter(r => r.registration_status === 'confirmed').length,
    checkedIn: registrations.filter(r => r.check_in_status).length,
    cancelled: registrations.filter(r => r.registration_status === 'cancelled').length,
  };

  if (loading) return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center">
      <Spinner />
    </div>
  );

  const STAT_CARDS = [
    { label: 'Total',      value: stats.total,     accent: 'text-sky-300',    ring: 'border-sky-400/20 bg-sky-400/10' },
    { label: 'Confirmed',  value: stats.confirmed,  accent: 'text-[#64ffda]',  ring: 'border-[#64ffda]/20 bg-[#64ffda]/10' },
    { label: 'Checked In', value: stats.checkedIn,  accent: 'text-indigo-300', ring: 'border-indigo-400/20 bg-indigo-400/10' },
    { label: 'Cancelled',  value: stats.cancelled,  accent: 'text-red-400',    ring: 'border-red-400/20 bg-red-400/10' },
  ];

  const STATUS_FILTERS = ['all', 'confirmed', 'waitlisted', 'cancelled'];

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
            {/* Breadcrumb */}
            <div className="flex items-center gap-1.5 text-[11px] text-white/35 mb-3">
              <Link to="/dashboard" className="text-[#64ffda]/70 hover:text-[#64ffda] transition-colors duration-150">
                Dashboard
              </Link>
              <span>/</span>
              <span className="text-white/35 truncate max-w-[200px]">{event?.title}</span>
            </div>
            <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#64ffda] mb-2">
              Event Management
            </p>
            <h1 className="text-3xl font-bold text-white tracking-tight">Registrations</h1>
            <p className="text-white/50 text-sm mt-1 truncate max-w-lg">{event?.title}</p>
          </div>
          <Link to={`/events/${id}`} className={btnSecondary}>
            <IconBack />
            Back to Event
          </Link>
        </div>

        {/* ── Stat cards ───────────────────────────────────────────────── */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-7">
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

        {/* ── Toolbar ──────────────────────────────────────────────────── */}
        <div className="flex flex-wrap items-center gap-3 mb-5">

          {/* Search */}
          <div className="relative flex-1 min-w-[200px] max-w-sm">
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30">
              <IconSearch />
            </div>
            <input
              type="text"
              placeholder="Search by name, email, student ID…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm font-light placeholder:text-white/25 focus:outline-none focus:border-[#64ffda]/50 focus:shadow-[0_0_0_3px_rgba(100,255,218,0.1)] transition-all duration-200"
            />
          </div>

          {/* Status filters */}
          <div className="flex gap-1.5 p-1 rounded-xl bg-white/5 border border-white/10">
            {STATUS_FILTERS.map(s => {
              const active = statusFilter === s;
              return (
                <button
                  key={s}
                  onClick={() => setStatusFilter(s)}
                  className={`px-3.5 py-1.5 rounded-lg text-[11px] font-medium tracking-wide capitalize transition-all duration-200 ${
                    active
                      ? 'bg-[#64ffda] text-slate-900 shadow-[0_0_10px_rgba(100,255,218,0.2)]'
                      : 'text-white/40 hover:text-white hover:bg-white/8'
                  }`}
                >
                  {s}
                </button>
              );
            })}
          </div>

          {/* Export */}
          <button
            onClick={() => exportRegistrations(filtered, event?.title)}
            className={btnSecondary + ' ml-auto'}
          >
            <IconDownload />
            Export CSV
          </button>
        </div>

        {/* ── Table ────────────────────────────────────────────────────── */}
        <div className={`${glassSubtle} rounded-2xl overflow-hidden`}>
          {filtered.length === 0 ? (
            <div className="py-20 flex flex-col items-center gap-3 text-center">
              <div className="w-12 h-12 rounded-2xl border border-white/10 bg-white/5 flex items-center justify-center text-white/20">
                <IconClipboard />
              </div>
              <p className="text-white/40 text-sm">No registrations found</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/8">
                    {['#', 'Participant', 'Student ID', 'Department', 'Team', 'Status', 'Registered At', 'Check-In', 'Action'].map(h => (
                      <th
                        key={h}
                        className="px-4 py-3.5 text-left text-[10px] font-semibold tracking-[0.15em] uppercase text-white/30 whitespace-nowrap"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((reg, idx) => (
                    <tr
                      key={reg.id}
                      className="border-b border-white/5 last:border-0 hover:bg-white/4 transition-colors duration-150"
                    >
                      {/* # */}
                      <td className="px-4 py-3.5 text-[12px] text-white/25 tabular-nums">{idx + 1}</td>

                      {/* Participant */}
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-2.5">
                          <div className="w-7 h-7 rounded-lg bg-[#64ffda]/10 border border-[#64ffda]/20 flex items-center justify-center text-[#64ffda] text-[11px] font-semibold flex-shrink-0">
                            {reg.name?.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <div className="text-[13px] text-white/90 font-medium leading-none">{reg.name}</div>
                            <div className="text-[11px] text-white/35 mt-0.5">{reg.email}</div>
                          </div>
                        </div>
                      </td>

                      {/* Student ID */}
                      <td className="px-4 py-3.5 text-[12px] text-white/40 font-mono">
                        {reg.student_id || '—'}
                      </td>

                      {/* Department */}
                      <td className="px-4 py-3.5 text-[12px] text-white/40">
                        {reg.department || '—'}
                      </td>

                      {/* Team */}
                      <td className="px-4 py-3.5 text-[12px] text-white/40">
                        {reg.team_name || '—'}
                      </td>

                      {/* Status */}
                      <td className="px-4 py-3.5">
                        <StatusBadge status={reg.registration_status} />
                      </td>

                      {/* Registered At */}
                      <td className="px-4 py-3.5 text-[11px] text-white/35 whitespace-nowrap">
                        {formatDateTime(reg.registered_at)}
                      </td>

                      {/* Check-In status */}
                      <td className="px-4 py-3.5">
                        {reg.check_in_status ? (
                          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#64ffda]">
                            <span className="w-4 h-4 rounded-full bg-[#64ffda]/15 border border-[#64ffda]/30 flex items-center justify-center">
                              <IconCheck />
                            </span>
                            Done
                          </span>
                        ) : (
                          <span className="text-[11px] text-white/25">Pending</span>
                        )}
                      </td>

                      {/* Action */}
                      <td className="px-4 py-3.5">
                        {!reg.check_in_status && reg.registration_status === 'confirmed' && (
                          <button
                            onClick={() => handleCheckIn(reg.id, reg.name)}
                            className={btnSuccess}
                          >
                            <IconCheck />
                            Check In
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Row count */}
        {filtered.length > 0 && (
          <p className="text-[11px] text-white/25 mt-3 text-right">
            Showing {filtered.length} of {registrations.length} registrations
          </p>
        )}

      </div>
    </div>
  );
};

export default EventRegistrations;