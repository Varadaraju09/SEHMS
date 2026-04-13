import React from 'react';
import { Link } from 'react-router-dom';
import {
  formatDate, formatCurrency, truncate,
  getEventTypeLabel, isEventUpcoming, isRegistrationOpen, buildImageUrl,
} from '../../utils/helpers';

/* ─── Badge variant map (static strings for Tailwind JIT) ────────────── */
const badgeClass = {
  hackathon:   'bg-teal-400/20   text-teal-300   border-teal-400/40',
  workshop:    'bg-amber-400/20  text-amber-300  border-amber-400/40',
  seminar:     'bg-purple-400/20 text-purple-300 border-purple-400/40',
  cultural:    'bg-pink-400/20   text-pink-300   border-pink-400/40',
  sports:      'bg-orange-400/20 text-orange-300 border-orange-400/40',
  tech_talk:   'bg-blue-400/20   text-blue-300   border-blue-400/40',
  competition: 'bg-rose-400/20   text-rose-300   border-rose-400/40',
  default:     'bg-white/10      text-white/70   border-white/20',
};

const Badge = ({ type, children }) => (
  <span className={`px-2.5 py-1 rounded-full text-[11px] font-medium border backdrop-blur-sm ${badgeClass[type] || badgeClass.default}`}>
    {children}
  </span>
);

const EventCard = ({ event, showStatus = false }) => {
  const upcoming  = isEventUpcoming(event.start_date);
  const regOpen   = isRegistrationOpen(event.registration_deadline);
  const isFull    = event.max_participants > 0 && event.registered_count >= event.max_participants;
  const bannerUrl = buildImageUrl(event.banner_url);
  const fillPct   = event.max_participants > 0
    ? Math.min(100, (event.registered_count / event.max_participants) * 100)
    : 0;

  return (
    <Link
      to={`/events/${event.id}`}
      className="group block h-full bg-white/[0.08] border border-white/[0.15] rounded-2xl overflow-hidden backdrop-blur-xl shadow-[0_8px_32px_rgba(31,38,135,0.35)] hover:shadow-[0_12px_40px_rgba(31,38,135,0.5)] hover:-translate-y-1 hover:border-teal-400/30 transition-all duration-300 flex flex-col"
    >
      {/* ── Banner ──────────────────────────────────────────────── */}
      <div className="relative h-44 overflow-hidden bg-gradient-to-br from-teal-400/10 to-[#302b63]">
        {bannerUrl ? (
          <img
            src={bannerUrl}
            alt={event.title}
            loading="lazy"
            className="w-full h-full object-cover opacity-70 group-hover:scale-105 group-hover:opacity-80 transition-all duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-6xl font-black tracking-tighter text-white/[0.06] select-none">
              {getEventTypeLabel(event.event_type).split(' ')[0].toUpperCase()}
            </span>
          </div>
        )}

        {/* Gradient fade at bottom */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f0c29]/80 via-transparent to-transparent" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <Badge type={event.event_type}>{getEventTypeLabel(event.event_type)}</Badge>
          {showStatus && (
            <Badge type="default">{event.status}</Badge>
          )}
          {!upcoming && (
            <span className="px-2.5 py-1 rounded-full text-[11px] font-medium border bg-white/10 text-white/50 border-white/20">
              Ended
            </span>
          )}
          {isFull && upcoming && (
            <span className="px-2.5 py-1 rounded-full text-[11px] font-medium border bg-red-400/15 text-red-400 border-red-400/40">
              Full
            </span>
          )}
          {upcoming && regOpen && !isFull && (
            <span className="px-2.5 py-1 rounded-full text-[11px] font-medium border bg-teal-400/15 text-teal-300 border-teal-400/40">
              Open
            </span>
          )}
        </div>
      </div>

      {/* ── Body ────────────────────────────────────────────────── */}
      <div className="p-4 flex-1 flex flex-col gap-2.5">

        {/* College */}
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-teal-300 shadow-[0_0_6px_rgba(100,255,218,0.7)] flex-shrink-0" />
          <span className="text-[11px] text-white/50 truncate">{event.college_name}</span>
        </div>

        {/* Title */}
        <h3 className="text-sm font-black text-white leading-snug line-clamp-2 group-hover:text-teal-100 transition-colors">
          {truncate(event.title, 60)}
        </h3>

        {/* Description */}
        <p className="text-xs text-white/45 line-clamp-2 leading-relaxed">
          {truncate(event.description, 100)}
        </p>

        {/* Meta */}
        <div className="space-y-1 mt-1">
          <div className="flex items-center gap-2 text-xs text-white/50">
            <span className="text-sm">📅</span>
            <span>{formatDate(event.start_date)}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-white/50">
            <span className="text-sm">📍</span>
            <span>{event.is_online ? '🌐 Online' : (event.venue || 'TBA')}</span>
          </div>
        </div>

        {/* Fee */}
        <div className="bg-white/[0.05] border border-white/[0.10] rounded-xl px-3 py-2">
          <span className={`text-xs font-black ${event.registration_fee > 0 ? 'text-amber-300' : 'text-teal-300 drop-shadow-[0_0_6px_rgba(100,255,218,0.4)]'}`}>
            {formatCurrency(event.registration_fee)}
            {event.registration_fee === 0 && ' — Free'}
          </span>
        </div>

        {/* Capacity bar */}
        {event.max_participants > 0 && (
          <div className="space-y-1">
            <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-teal-300 to-teal-400/50 shadow-[0_0_6px_rgba(100,255,218,0.4)] transition-all duration-700"
                style={{ width: `${fillPct}%` }}
              />
            </div>
            <span className="text-[11px] text-white/40">
              {event.registered_count || 0}/{event.max_participants} registered
            </span>
          </div>
        )}

        {/* Tags */}
        {event.tags?.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-auto pt-1">
            {event.tags.slice(0, 3).map((tag, i) => (
              <span key={i} className="text-[11px] px-2.5 py-0.5 rounded-full bg-white/[0.06] border border-white/[0.12] text-teal-300/80">
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
};

export default EventCard;