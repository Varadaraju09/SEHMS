import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { eventsAPI, registrationsAPI } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import {
  formatDateTime, formatDate, formatCurrency,
  getEventTypeLabel, isRegistrationOpen, isEventUpcoming, buildImageUrl,
} from '../utils/helpers';
import AnnouncementForm from '../components/events/AnnouncementForm';

/* ─── Badge variant map (static strings required for Tailwind JIT) ─── */
const badgeClass = {
  hackathon:   'bg-teal-400/20   text-teal-300   border border-teal-400/40',
  workshop:    'bg-amber-400/20  text-amber-300  border border-amber-400/40',
  seminar:     'bg-purple-400/20 text-purple-300 border border-purple-400/40',
  cultural:    'bg-pink-400/20   text-pink-300   border border-pink-400/40',
  sports:      'bg-orange-400/20 text-orange-300 border border-orange-400/40',
  tech_talk:   'bg-blue-400/20   text-blue-300   border border-blue-400/40',
  competition: 'bg-rose-400/20   text-rose-300   border border-rose-400/40',
  approved:    'bg-teal-400/10   text-teal-300   border border-teal-400/30',
  pending:     'bg-amber-400/10  text-amber-300  border border-amber-400/30',
  cancelled:   'bg-red-400/15    text-red-400    border border-red-400/40',
  confirmed:   'bg-teal-400/10   text-teal-300   border border-teal-400/30',
  default:     'bg-white/10      text-white       border border-white/20',
};

const Badge = ({ type, children }) => (
  <span className={`px-3 py-0.5 rounded-full text-[11px] font-medium tracking-wide backdrop-blur-sm ${badgeClass[type] || badgeClass.default}`}>
    {children}
  </span>
);

const GlassCard = ({ children, className = '' }) => (
  <div className={`bg-white/[0.08] border border-white/[0.15] rounded-2xl backdrop-blur-xl shadow-[0_8px_32px_rgba(31,38,135,0.4),inset_0_1px_0_rgba(255,255,255,0.08)] p-5 mb-4 ${className}`}>
    {children}
  </div>
);

const SectionTitle = ({ children }) => (
  <h2 className="text-[11px] font-medium uppercase tracking-[0.12em] text-teal-300 mb-3 pb-2 border-b border-teal-400/20">
    {children}
  </h2>
);

const SidebarTitle = ({ children }) => (
  <h3 className="text-[11px] font-medium uppercase tracking-[0.12em] text-teal-300 mb-3 pb-2 border-b border-teal-400/20">
    {children}
  </h3>
);

const DetailItem = ({ icon, label, value }) => (
  <div className="flex items-start gap-3 mb-3 last:mb-0">
    <span className="text-sm mt-0.5 leading-none">{icon}</span>
    <div>
      <div className="text-[11px] text-white/50 mb-0.5">{label}</div>
      <div className="text-sm font-medium text-white">{value}</div>
    </div>
  </div>
);

/* ─── Main component ─────────────────────────────────────────────────── */
const EventDetail = () => {
  const { id }      = useParams();
  const navigate    = useNavigate();
  const { user, isStudent, canManageEvents } = useAuth();

  const [event,         setEvent]         = useState(null);
  const [userReg,       setUserReg]       = useState(null);
  const [announcements, setAnnouncements] = useState([]);
  const [loading,       setLoading]       = useState(true);
  const [registering,   setRegistering]   = useState(false);
  const [teamName,      setTeamName]      = useState('');
  const [showTeamInput, setShowTeamInput] = useState(false);

  useEffect(() => {
    eventsAPI.getOne(id)
      .then(r => {
        setEvent(r.data.event);
        setUserReg(r.data.userRegistration);
        setAnnouncements(r.data.announcements || []);
      })
      .catch(() => navigate('/events'))
      .finally(() => setLoading(false));
  }, [id, navigate]);

  const handleRegister = async () => {
    if (!user) return navigate('/login', { state: { from: { pathname: `/events/${id}` } } });
    if (!isStudent) return toast.error('Only students can register for events');
    if (event.is_team_event && !teamName.trim()) {
      setShowTeamInput(true);
      return toast.error('Please enter a team name');
    }
    setRegistering(true);
    try {
      await registrationsAPI.register({ event_id: id, team_name: teamName || null });
      toast.success('Registered successfully! 🎉');
      const r = await eventsAPI.getOne(id);
      setEvent(r.data.event);
      setUserReg(r.data.userRegistration);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setRegistering(false);
    }
  };

  const handleCancel = async () => {
    if (!window.confirm('Cancel your registration for this event?')) return;
    try {
      await registrationsAPI.cancel(userReg.id);
      toast.success('Registration cancelled');
      setUserReg(null);
    } catch {
      toast.error('Failed to cancel');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e]">
        <div className="w-12 h-12 rounded-full border-2 border-teal-400/20 border-t-teal-400 animate-spin" />
      </div>
    );
  }

  if (!event) return null;

  const bannerUrl   = buildImageUrl(event.banner_url);
  const regOpen     = isRegistrationOpen(event.registration_deadline);
  const upcoming    = isEventUpcoming(event.start_date);
  const isFull      = event.max_participants > 0 && event.registered_count >= event.max_participants;
  const canRegister = !userReg && regOpen && upcoming && !isFull && event.status === 'approved';
  const fillPct     = event.max_participants > 0
    ? Math.min(100, (event.registered_count / event.max_participants) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] text-white antialiased">

      {/* ── Banner ──────────────────────────────────────────────────── */}
      <div className="relative h-56 overflow-hidden flex items-end bg-gradient-to-br from-teal-400/10 to-[#302b63]">
        {bannerUrl ? (
          <img src={bannerUrl} alt={event.title} className="absolute inset-0 w-full h-full object-cover opacity-60" />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-[80px] font-black tracking-tighter text-white/[0.05] select-none pointer-events-none">
            {getEventTypeLabel(event.event_type).split(' ')[0].toUpperCase()}
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f0c29]/90 via-transparent to-transparent" />
        <div className="relative z-10 px-6 pb-4 flex gap-2 flex-wrap">
          <Badge type={event.event_type}>{getEventTypeLabel(event.event_type)}</Badge>
          <Badge type={event.status}>{event.status}</Badge>
          {!upcoming && <Badge type="cancelled">Event Ended</Badge>}
        </div>
      </div>

      {/* ── Body grid ───────────────────────────────────────────────── */}
      <div className="max-w-5xl mx-auto px-5 py-6 grid grid-cols-1 lg:grid-cols-[1fr_296px] gap-6">

        {/* ── Main column ─────────────────────────────────────────── */}
        <div>

          {/* Title block */}
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="w-2 h-2 rounded-full bg-teal-300 shadow-[0_0_8px_rgba(100,255,218,0.7)] flex-shrink-0" />
              <span className="text-xs text-white/50 tracking-wide">{event.college_name}</span>
            </div>
            <h1 className="text-[26px] font-black leading-tight mb-2">{event.title}</h1>
            <div className="w-8 h-0.5 rounded-full bg-teal-300 mb-3 shadow-[0_0_10px_rgba(100,255,218,0.7)]" />
            <div className="flex flex-wrap gap-x-4 gap-y-1.5">
              {[
                `📅 ${formatDate(event.start_date, 'EEEE, MMM dd yyyy')}`,
                `⏰ ${formatDate(event.start_date, 'hh:mm a')} – ${formatDate(event.end_date, 'hh:mm a')}`,
                `👥 ${event.registered_count || 0} registered`,
                `👁 ${event.views_count} views`,
              ].map((s, i) => (
                <span key={i} className="text-xs text-white/50">{s}</span>
              ))}
            </div>
          </div>

          {/* About */}
          <div className="mb-6">
            <SectionTitle>About This Event</SectionTitle>
            <p className="text-sm text-white/55 leading-relaxed">{event.description}</p>
          </div>

          {event.requirements && (
            <div className="mb-6">
              <SectionTitle>Requirements</SectionTitle>
              <p className="text-sm text-white/55 leading-relaxed">{event.requirements}</p>
            </div>
          )}

          {event.rules && (
            <div className="mb-6">
              <SectionTitle>Rules</SectionTitle>
              <p className="text-sm text-white/55 leading-relaxed">{event.rules}</p>
            </div>
          )}

          {event.tags?.length > 0 && (
            <div className="mb-6">
              <SectionTitle>Topics</SectionTitle>
              <div className="flex flex-wrap gap-2">
                {event.tags.map((t, i) => (
                  <span key={i} className="px-3 py-1 rounded-full text-xs font-medium text-teal-300 bg-white/[0.08] border border-white/[0.15] backdrop-blur-sm">
                    #{t}
                  </span>
                ))}
              </div>
            </div>
          )}

          {announcements.length > 0 && (
            <div className="mb-6">
              <SectionTitle>📢 Announcements</SectionTitle>
              <div className="space-y-3">
                {announcements.map(a => (
                  <div
                    key={a.id}
                    className={`rounded-xl p-4 backdrop-blur-xl bg-white/[0.08] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] ${
                      a.is_pinned ? 'border border-teal-400/30' : 'border border-white/[0.10]'
                    }`}
                  >
                    {a.is_pinned && <span className="text-[11px] text-teal-300 font-medium block mb-1.5">📌 Pinned</span>}
                    <h4 className="text-sm font-medium mb-1">{a.title}</h4>
                    <p className="text-xs text-white/55 leading-relaxed">{a.content}</p>
                    <span className="text-[11px] text-teal-400/60 mt-2 block">— {a.author_name}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* ── Sidebar ─────────────────────────────────────────────── */}
        <div>

          {/* Registration card */}
          <GlassCard>
            <div className="mb-4">
              <span className={`text-2xl font-black ${event.registration_fee > 0 ? 'text-amber-300' : 'text-teal-300 drop-shadow-[0_0_10px_rgba(100,255,218,0.5)]'}`}>
                {formatCurrency(event.registration_fee)}
              </span>
              {event.prize_pool && (
                <div className="text-xs text-white/50 mt-1">🏆 {event.prize_pool}</div>
              )}
            </div>

            {userReg ? (
              <div>
                <div className="flex items-center gap-2 flex-wrap mb-3 text-sm font-medium text-teal-300">
                  ✅ Registered
                  <Badge type={userReg.registration_status}>{userReg.registration_status}</Badge>
                </div>
                {userReg.registration_status !== 'cancelled' && (
                  <button
                    onClick={handleCancel}
                    className="w-full py-2.5 rounded-xl text-sm font-medium bg-red-400/10 border border-red-400/40 text-red-400 hover:bg-red-400/20 transition-all cursor-pointer"
                  >
                    Cancel Registration
                  </button>
                )}
              </div>
            ) : canRegister ? (
              <div>
                {event.is_team_event && (
                  <div className="mb-3">
                    <label className="text-xs text-white/50 block mb-1.5">
                      Team Name {showTeamInput ? '*' : '(optional)'}
                    </label>
                    <input
                      value={teamName}
                      onChange={e => setTeamName(e.target.value)}
                      placeholder="Enter team name"
                      className="w-full px-3 py-2.5 rounded-xl text-sm bg-white/[0.06] border border-white/[0.15] text-white placeholder:text-white/25 outline-none focus:border-teal-400/50 focus:ring-2 focus:ring-teal-400/10 transition-all"
                    />
                    <span className="text-[11px] text-white/40 mt-1 block">
                      Team size: {event.min_team_size}–{event.max_team_size} members
                    </span>
                  </div>
                )}
                <button
                  onClick={handleRegister}
                  disabled={registering}
                  className="w-full py-2.5 rounded-xl text-sm font-medium bg-gradient-to-br from-teal-400/25 to-teal-400/10 border border-teal-400/50 text-teal-300 hover:from-teal-400/35 hover:shadow-[0_0_18px_rgba(100,255,218,0.25)] transition-all disabled:opacity-50 cursor-pointer"
                >
                  {registering ? 'Registering…' : 'Register Now'}
                </button>
              </div>
            ) : (
              <div className="text-sm text-white/50">
                {!upcoming ? '⏰ Event has ended'
                  : isFull ? '❌ Event is full'
                  : !regOpen ? '🔒 Registration closed'
                  : event.status !== 'approved' ? '⏳ Event not yet approved'
                  : !user ? (
                    <Link to="/login" className="block w-full py-2.5 text-center rounded-xl text-sm font-medium bg-gradient-to-br from-teal-400/25 to-teal-400/10 border border-teal-400/50 text-teal-300 hover:from-teal-400/35 transition-all">
                      Login to Register
                    </Link>
                  ) : null}
              </div>
            )}

            {event.max_participants > 0 && (
              <div className="mt-4">
                <div className="flex justify-between mb-1.5">
                  <span className="text-xs text-white/50">Capacity</span>
                  <span className="text-xs font-medium">{event.registered_count}/{event.max_participants}</span>
                </div>
                <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-teal-300 to-teal-400/50 shadow-[0_0_8px_rgba(100,255,218,0.4)] transition-all duration-700"
                    style={{ width: `${fillPct}%` }}
                  />
                </div>
              </div>
            )}
          </GlassCard>

          {/* Event Details */}
          <GlassCard>
            <SidebarTitle>Event Details</SidebarTitle>
            <DetailItem icon="📅" label="Start Date"     value={formatDateTime(event.start_date)} />
            <DetailItem icon="🏁" label="End Date"       value={formatDateTime(event.end_date)} />
            {event.registration_deadline && (
              <DetailItem icon="⏳" label="Reg. Deadline" value={formatDateTime(event.registration_deadline)} />
            )}
            <DetailItem icon="📍" label="Venue" value={event.is_online ? '🌐 Online Event' : event.venue} />
            {event.is_team_event && (
              <DetailItem icon="👥" label="Team Size" value={`${event.min_team_size}–${event.max_team_size} members`} />
            )}
          </GlassCard>

          {/* Contact */}
          {(event.contact_email || event.contact_phone) && (
            <GlassCard>
              <SidebarTitle>Contact Organizer</SidebarTitle>
              {event.contact_email && (
                <div className="flex items-start gap-3 mb-3">
                  <span className="text-sm mt-0.5">📧</span>
                  <div>
                    <div className="text-[11px] text-white/50 mb-0.5">Email</div>
                    <a href={`mailto:${event.contact_email}`} className="text-sm font-medium text-teal-300 hover:underline">
                      {event.contact_email}
                    </a>
                  </div>
                </div>
              )}
              {event.contact_phone && (
                <DetailItem icon="📞" label="Phone" value={event.contact_phone} />
              )}
            </GlassCard>
          )}

          {/* Admin actions */}
          {canManageEvents && (
            <GlassCard>
              <SidebarTitle>Manage Event</SidebarTitle>
              <div className="flex flex-col gap-2">
                <Link to={`/events/${id}/edit`}
                  className="py-2.5 px-4 rounded-xl text-sm font-medium text-center bg-white/[0.08] border border-white/[0.15] text-white/60 hover:text-white hover:border-white/30 transition-all">
                  ✏️ Edit Event
                </Link>
                <Link to={`/events/${id}/registrations`}
                  className="py-2.5 px-4 rounded-xl text-sm font-medium text-center bg-white/[0.08] border border-white/[0.15] text-white/60 hover:text-white hover:border-white/30 transition-all">
                  📋 View Registrations
                </Link>
                {event.event_type === 'hackathon' && (
                  <Link to={`/events/${id}/submissions`}
                    className="py-2.5 px-4 rounded-xl text-sm font-medium text-center bg-teal-400/10 border border-teal-400/30 text-teal-300 hover:bg-teal-400/20 transition-all">
                    🏆 View Submissions
                  </Link>
                )}
              </div>
              <div className="mt-3">
                <AnnouncementForm
                  eventId={id}
                  onSuccess={() => eventsAPI.getOne(id).then(r => setAnnouncements(r.data.announcements || []))}
                />
              </div>
            </GlassCard>
          )}

        </div>
      </div>
    </div>
  );
};

export default EventDetail;