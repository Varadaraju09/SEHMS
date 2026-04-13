import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { eventsAPI } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { formatDate, getEventTypeLabel } from '../utils/helpers';

const Dashboard = () => {
  const { user } = useAuth();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    eventsAPI.getMyEvents()
      .then(r => setEvents(r.data.events))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleStatusUpdate = async (id, status) => {
    try {
      await eventsAPI.updateStatus(id, status);
      setEvents(prev => prev.map(e => e.id === id ? { ...e, status } : e));
    } catch {}
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this event? This cannot be undone.')) return;
    try {
      await eventsAPI.delete(id);
      setEvents(prev => prev.filter(e => e.id !== id));
    } catch {}
  };

  const stats = {
    total: events.length,
    approved: events.filter(e => e.status === 'approved').length,
    pending: events.filter(e => e.status === 'pending').length,
    totalRegs: events.reduce((sum, e) => sum + (parseInt(e.registered_count) || 0), 0),
  };

  const filtered = filter === 'all' ? events : events.filter(e => e.status === filter);

  /* ── Badge colours keyed to status / event_type ── */
  const statusBadge = {
    approved:  'bg-[#64ffda]/10 text-[#64ffda] border border-[#64ffda]/30',
    pending:   'bg-amber-400/10  text-amber-300  border border-amber-400/30',
    draft:     'bg-white/10      text-white/60   border border-white/20',
    rejected:  'bg-red-400/10   text-red-400    border border-red-400/30',
    completed: 'bg-indigo-400/10 text-indigo-300 border border-indigo-400/30',
  };

  const typeBadge = {
    hackathon:  'bg-purple-400/10 text-purple-300 border border-purple-400/30',
    workshop:   'bg-sky-400/10    text-sky-300    border border-sky-400/30',
    seminar:    'bg-teal-400/10   text-teal-300   border border-teal-400/30',
    cultural:   'bg-pink-400/10   text-pink-300   border border-pink-400/30',
    sports:     'bg-orange-400/10 text-orange-300 border border-orange-400/30',
  };

  const getBadge = (map, key) =>
    map[key] ?? 'bg-white/10 text-white/60 border border-white/20';

  return (
    /* ── Page wrapper — dark deep-navy background ── */
    <div className="min-h-screen bg-[#0a0a1a] font-['Poppins',sans-serif] px-4 py-8 md:px-8">
      <div className="max-w-6xl mx-auto space-y-8">

        {/* ── Page header ── */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-medium text-white tracking-wide">Dashboard</h1>
            <p className="text-sm text-white/50 mt-1 tracking-wide">
              Manage your college events and registrations
            </p>
          </div>
          <Link
            to="/events/create"
            className="
              flex items-center gap-2 px-4 py-2 rounded-2xl text-sm font-medium
              text-[#64ffda] border border-[#64ffda]/40
              bg-[#64ffda]/5
              hover:bg-[#64ffda]/15 hover:border-[#64ffda]/60
              transition-all duration-300
              shadow-[0_0_12px_rgba(100,255,218,0.08)]
            "
          >
            + Create Event
          </Link>
        </div>

        {/* ── Stat cards ── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Total Events',        value: stats.total,    accent: 'text-[#64ffda]', glow: 'shadow-[0_0_18px_rgba(100,255,218,0.10)]' },
            { label: 'Approved',            value: stats.approved, accent: 'text-emerald-400', glow: 'shadow-[0_0_18px_rgba(52,211,153,0.10)]' },
            { label: 'Pending Review',      value: stats.pending,  accent: 'text-amber-400',  glow: 'shadow-[0_0_18px_rgba(251,191,36,0.10)]' },
            { label: 'Total Registrations', value: stats.totalRegs,accent: 'text-sky-400',    glow: 'shadow-[0_0_18px_rgba(56,189,248,0.10)]' },
          ].map((s, i) => (
            <div
              key={i}
              className={`
                rounded-2xl border border-white/10
                bg-white/5 backdrop-blur-md
                px-5 py-4 flex flex-col gap-1
                ${s.glow}
              `}
            >
              <span className="text-xs text-white/40 font-medium tracking-wider uppercase">
                {s.label}
              </span>
              <span className={`text-3xl font-medium ${s.accent}`}>
                {s.value}
              </span>
            </div>
          ))}
        </div>

        {/* ── Events table card ── */}
        <div
          className="
            rounded-2xl border border-white/10
            bg-white/[0.07] backdrop-blur-md
            overflow-hidden
            shadow-[0_8px_32px_rgba(31,38,135,0.25),inset_0_1px_0_rgba(255,255,255,0.08)]
          "
        >
          {/* Table header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-6 py-4 border-b border-white/10">
            <h2 className="text-base font-medium text-white tracking-wide">My Events</h2>

            {/* Filter tabs */}
            <div className="flex flex-wrap gap-1">
              {['all', 'approved', 'pending', 'draft', 'rejected', 'completed'].map(s => (
                <button
                  key={s}
                  onClick={() => setFilter(s)}
                  className={`
                    flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-medium
                    transition-all duration-200
                    ${filter === s
                      ? 'bg-[#64ffda]/15 text-[#64ffda] border border-[#64ffda]/30 shadow-[0_0_8px_rgba(100,255,218,0.15)]'
                      : 'text-white/50 border border-white/10 hover:text-white/80 hover:border-white/20'
                    }
                  `}
                >
                  {s === 'all' ? 'All' : s.charAt(0).toUpperCase() + s.slice(1)}
                  {s !== 'all' && (
                    <span className="bg-white/10 text-white/50 rounded-full px-1.5 py-0.5 text-[10px]">
                      {events.filter(e => e.status === s).length}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Body */}
          {loading ? (
            <div className="flex items-center justify-center py-16">
              <div className="w-8 h-8 rounded-full border-2 border-white/10 border-t-[#64ffda] animate-spin" />
            </div>
          ) : filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 gap-3 text-center">
              <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white/30 text-xl">
                ≡
              </div>
              <p className="text-white/60 font-medium">No events yet</p>
              <p className="text-white/30 text-sm">Create your first event to get started</p>
              <Link
                to="/events/create"
                className="mt-2 px-4 py-2 rounded-xl text-sm font-medium text-[#64ffda] border border-[#64ffda]/40 bg-[#64ffda]/5 hover:bg-[#64ffda]/15 transition-all duration-200"
              >
                Create Event
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/8">
                    {['Event', 'Type', 'Date', 'Registrations', 'Status', 'Actions'].map(h => (
                      <th
                        key={h}
                        className="px-5 py-3 text-left text-xs font-medium text-white/40 uppercase tracking-wider"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06]">
                  {filtered.map(event => (
                    <tr
                      key={event.id}
                      className="hover:bg-white/[0.04] transition-colors duration-150"
                    >
                      {/* Event name */}
                      <td className="px-5 py-3.5">
                        <p className="text-white font-medium leading-tight">{event.title}</p>
                        <p className="text-white/40 text-xs mt-0.5">{event.venue || 'Online'}</p>
                      </td>

                      {/* Type badge */}
                      <td className="px-5 py-3.5">
                        <span className={`px-2.5 py-1 rounded-xl text-xs font-medium ${getBadge(typeBadge, event.event_type)}`}>
                          {getEventTypeLabel(event.event_type)}
                        </span>
                      </td>

                      {/* Date */}
                      <td className="px-5 py-3.5 text-white/50 text-xs whitespace-nowrap">
                        {formatDate(event.start_date)}
                      </td>

                      {/* Registrations */}
                      <td className="px-5 py-3.5">
                        <span className="text-[#64ffda] font-medium">
                          {event.registered_count || 0}
                          {event.max_participants > 0 && (
                            <span className="text-white/30">/{event.max_participants}</span>
                          )}
                        </span>
                      </td>

                      {/* Status badge */}
                      <td className="px-5 py-3.5">
                        <span className={`px-2.5 py-1 rounded-xl text-xs font-medium capitalize ${getBadge(statusBadge, event.status)}`}>
                          {event.status}
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <Link
                            to={`/events/${event.id}`}
                            className="px-2.5 py-1 rounded-lg text-xs font-medium text-white/70 border border-white/15 hover:bg-white/10 hover:text-white transition-all duration-150"
                          >
                            View
                          </Link>
                          <Link
                            to={`/events/${event.id}/edit`}
                            className="px-2.5 py-1 rounded-lg text-xs font-medium text-white/70 border border-white/15 hover:bg-white/10 hover:text-white transition-all duration-150"
                          >
                            Edit
                          </Link>
                          <Link
                            to={`/events/${event.id}/registrations`}
                            className="px-2.5 py-1 rounded-lg text-xs font-medium text-sky-400/80 border border-sky-400/20 hover:bg-sky-400/10 hover:text-sky-300 transition-all duration-150"
                          >
                            Regs
                          </Link>
                          {event.event_type === 'hackathon' && (
                            <Link
                              to={`/events/${event.id}/submissions`}
                              className="px-2.5 py-1 rounded-lg text-xs font-medium text-amber-400/80 border border-amber-400/20 hover:bg-amber-400/10 hover:text-amber-300 transition-all duration-150"
                            >
                              Subs
                            </Link>
                          )}
                          <button
                            onClick={() => handleDelete(event.id)}
                            className="px-2.5 py-1 rounded-lg text-xs font-medium text-red-400/80 border border-red-400/20 hover:bg-red-400/10 hover:text-red-300 transition-all duration-150"
                          >
                            Del
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Dashboard;