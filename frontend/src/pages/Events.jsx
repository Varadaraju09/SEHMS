import React, { useState, useEffect, useCallback } from 'react';
import { eventsAPI } from '../utils/api';
import EventCard from '../components/events/EventCard';

/*
  Google Fonts — add to index.html:
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
*/

const EVENT_TYPES = [
  { value: 'all',         label: 'All' },
  { value: 'hackathon',   label: 'Hackathons' },
  { value: 'workshop',    label: 'Workshops' },
  { value: 'seminar',     label: 'Seminars' },
  { value: 'cultural',    label: 'Cultural' },
  { value: 'sports',      label: 'Sports' },
  { value: 'tech_talk',   label: 'Tech Talks' },
  { value: 'competition', label: 'Competitions' },
  { value: 'other',       label: 'Other' },
];

const SORT_OPTIONS = [
  { value: 'start_date',  label: 'Date: Upcoming' },
  { value: 'created_at',  label: 'Newest First' },
  { value: 'popular',     label: 'Most Viewed' },
];

/* ─── SVG Icons ──────────────────────────────────────────────────────────── */
const IconSearch = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);
const IconClose = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);
const IconChevronLeft = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="15 18 9 12 15 6"/>
  </svg>
);
const IconChevronRight = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6"/>
  </svg>
);
const IconEmpty = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
    <line x1="8" y1="11" x2="14" y2="11"/>
  </svg>
);

/* ─── Shared classes ─────────────────────────────────────────────────────── */
const glassSubtle = 'bg-white/5 border border-white/10 backdrop-blur-sm';

const btnSecondary =
  'inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-white/15 text-white/70 text-xs font-medium tracking-wide transition-all duration-200 hover:bg-white/10 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-white/70';

/* ─── Skeleton card ──────────────────────────────────────────────────────── */
const SkeletonCard = () => (
  <div className={`${glassSubtle} rounded-2xl overflow-hidden`}>
    <div className="h-40 bg-white/5 animate-pulse" />
    <div className="p-4 flex flex-col gap-2.5">
      <div className="h-2.5 w-2/5 rounded-full bg-white/8 animate-pulse" />
      <div className="h-4 w-4/5 rounded-full bg-white/8 animate-pulse" />
      <div className="h-3 w-full rounded-full bg-white/5 animate-pulse" />
      <div className="h-3 w-3/4 rounded-full bg-white/5 animate-pulse" />
    </div>
  </div>
);

/* ─── Events ─────────────────────────────────────────────────────────────── */
const Events = () => {
  const [events, setEvents]         = useState([]);
  const [pagination, setPagination] = useState({ total: 0, page: 1, totalPages: 1 });
  const [loading, setLoading]       = useState(true);
  const [filters, setFilters]       = useState({ search: '', event_type: 'all', sort: 'start_date', upcoming: false });
  const [searchInput, setSearchInput] = useState('');

  const fetchEvents = useCallback(async (page = 1) => {
    setLoading(true);
    try {
      const params = { page, limit: 12, ...filters };
      if (filters.event_type === 'all') delete params.event_type;
      if (filters.upcoming) params.upcoming = 'true';
      const { data } = await eventsAPI.getAll(params);
      setEvents(data.events);
      setPagination(data.pagination);
    } catch {
      setEvents([]);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => { fetchEvents(1); }, [fetchEvents]);

  /* Debounced search */
  useEffect(() => {
    const t = setTimeout(() => setFilters(p => ({ ...p, search: searchInput })), 400);
    return () => clearTimeout(t);
  }, [searchInput]);

  const clearSearch = () => {
    setSearchInput('');
    setFilters(p => ({ ...p, search: '' }));
  };

  /* Smart pagination: show at most 5 page numbers centred on current page */
  const pageNumbers = () => {
    const total = pagination.totalPages;
    const cur   = pagination.page;
    const delta = 2;
    const range = [];
    for (let i = Math.max(1, cur - delta); i <= Math.min(total, cur + delta); i++) {
      range.push(i);
    }
    return range;
  };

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

      {/* ── Page hero header ─────────────────────────────────────────── */}
      <div className="relative z-10 border-b border-white/6">
        <div className="container mx-auto px-6 lg:px-8 max-w-7xl py-14">
          <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#64ffda] mb-3">
            Platform
          </p>
          <h1 className="text-3xl font-bold text-white tracking-tight mb-2">Explore Events</h1>
          <p className="text-white/50 text-sm max-w-lg">
            Discover hackathons, workshops, seminars and more from colleges near you
          </p>

          {/* Search bar */}
          <div className="relative mt-7 max-w-xl">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30">
              <IconSearch />
            </div>
            <input
              type="text"
              placeholder="Search events, colleges, topics…"
              value={searchInput}
              onChange={e => setSearchInput(e.target.value)}
              className="w-full pl-11 pr-11 py-3.5 rounded-2xl bg-white/6 border border-white/12 text-white text-sm font-light placeholder:text-white/25 focus:outline-none focus:border-[#64ffda]/50 focus:shadow-[0_0_0_3px_rgba(100,255,218,0.1)] transition-all duration-200"
            />
            {searchInput && (
              <button
                onClick={clearSearch}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/70 transition-colors duration-150"
              >
                <IconClose />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ── Filters + content ────────────────────────────────────────── */}
      <div className="relative z-10 container mx-auto px-6 lg:px-8 max-w-7xl py-8">

        {/* Filter bar */}
        <div className="flex flex-wrap items-center gap-3 mb-7">

          {/* Type filters pill group */}
          <div className="flex flex-wrap gap-1.5">
            {EVENT_TYPES.map(({ value, label }) => {
              const active = filters.event_type === value;
              return (
                <button
                  key={value}
                  onClick={() => setFilters(p => ({ ...p, event_type: value }))}
                  className={`px-3.5 py-1.5 rounded-full text-[11px] font-medium tracking-wide border transition-all duration-200 ${
                    active
                      ? 'bg-[#64ffda]/15 border-[#64ffda]/40 text-[#64ffda] shadow-[0_0_10px_rgba(100,255,218,0.15)]'
                      : 'border-white/10 text-white/40 hover:text-white/70 hover:border-white/20 bg-white/3'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          {/* Right side controls */}
          <div className="flex items-center gap-3 ml-auto">

            {/* Upcoming toggle */}
            <label className="flex items-center gap-2.5 cursor-pointer group">
              <div className="relative">
                <input
                  type="checkbox"
                  checked={filters.upcoming}
                  onChange={e => setFilters(p => ({ ...p, upcoming: e.target.checked }))}
                  className="sr-only peer"
                />
                <div className="w-8 h-4 rounded-full border border-white/15 bg-white/5 peer-checked:bg-[#64ffda]/20 peer-checked:border-[#64ffda]/40 transition-all duration-200" />
                <div className="absolute top-0.5 left-0.5 w-3 h-3 rounded-full bg-white/30 peer-checked:bg-[#64ffda] peer-checked:translate-x-4 transition-all duration-200" />
              </div>
              <span className="text-[11px] text-white/40 group-hover:text-white/70 transition-colors duration-150 whitespace-nowrap">
                Upcoming only
              </span>
            </label>

            {/* Sort select */}
            <div className="relative">
              <select
                value={filters.sort}
                onChange={e => setFilters(p => ({ ...p, sort: e.target.value }))}
                className="pl-3.5 pr-8 py-2 rounded-xl bg-white/5 border border-white/10 text-white/60 text-[11px] font-medium focus:outline-none focus:border-[#64ffda]/40 transition-all duration-200 appearance-none cursor-pointer"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='10' viewBox='0 0 24 24' fill='none' stroke='%2364ffda' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E")`,
                  backgroundRepeat: 'no-repeat',
                  backgroundPosition: 'right 10px center',
                }}
              >
                {SORT_OPTIONS.map(o => (
                  <option key={o.value} value={o.value} className="bg-slate-900">{o.label}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Result count */}
        <div className="mb-5 h-5">
          {loading ? (
            <div className="w-32 h-3.5 rounded-full bg-white/8 animate-pulse" />
          ) : (
            <p className="text-[12px] text-white/35">
              <span className="text-white/70 font-medium">{pagination.total}</span> events found
              {filters.search && (
                <> for "<span className="text-[#64ffda]/80">{filters.search}</span>"</>
              )}
            </p>
          )}
        </div>

        {/* ── Grid ─────────────────────────────────────────────────── */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array(6).fill(0).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : events.length === 0 ? (
          <div className={`${glassSubtle} rounded-2xl py-20 flex flex-col items-center gap-4 text-center`}>
            <div className="w-12 h-12 rounded-2xl border border-white/10 bg-white/5 flex items-center justify-center text-white/20">
              <IconEmpty />
            </div>
            <div>
              <h3 className="text-white font-semibold mb-1">No events found</h3>
              <p className="text-white/40 text-sm">Try adjusting your filters or search query</p>
            </div>
            {(filters.search || filters.event_type !== 'all') && (
              <button
                onClick={() => {
                  clearSearch();
                  setFilters({ search: '', event_type: 'all', sort: 'start_date', upcoming: false });
                }}
                className="mt-1 text-[11px] text-[#64ffda]/70 hover:text-[#64ffda] transition-colors duration-150 underline underline-offset-2"
              >
                Clear all filters
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {events.map(e => <EventCard key={e.id} event={e} />)}
          </div>
        )}

        {/* ── Pagination ───────────────────────────────────────────── */}
        {pagination.totalPages > 1 && !loading && (
          <div className="flex items-center justify-center gap-2 mt-10">

            {/* Prev */}
            <button
              className={btnSecondary}
              disabled={pagination.page === 1}
              onClick={() => fetchEvents(pagination.page - 1)}
            >
              <IconChevronLeft />
              Prev
            </button>

            {/* Page numbers */}
            <div className="flex gap-1.5">
              {pagination.page > 3 && (
                <>
                  <button
                    onClick={() => fetchEvents(1)}
                    className="w-8 h-8 rounded-lg text-[12px] text-white/40 hover:text-white hover:bg-white/8 transition-all duration-150"
                  >
                    1
                  </button>
                  {pagination.page > 4 && (
                    <span className="w-8 h-8 flex items-center justify-center text-white/20 text-[12px]">…</span>
                  )}
                </>
              )}
              {pageNumbers().map(p => (
                <button
                  key={p}
                  onClick={() => fetchEvents(p)}
                  className={`w-8 h-8 rounded-lg text-[12px] font-medium transition-all duration-150 ${
                    pagination.page === p
                      ? 'bg-[#64ffda] text-slate-900 shadow-[0_0_10px_rgba(100,255,218,0.25)]'
                      : 'text-white/40 hover:text-white hover:bg-white/8'
                  }`}
                >
                  {p}
                </button>
              ))}
              {pagination.page < pagination.totalPages - 2 && (
                <>
                  {pagination.page < pagination.totalPages - 3 && (
                    <span className="w-8 h-8 flex items-center justify-center text-white/20 text-[12px]">…</span>
                  )}
                  <button
                    onClick={() => fetchEvents(pagination.totalPages)}
                    className="w-8 h-8 rounded-lg text-[12px] text-white/40 hover:text-white hover:bg-white/8 transition-all duration-150"
                  >
                    {pagination.totalPages}
                  </button>
                </>
              )}
            </div>

            {/* Next */}
            <button
              className={btnSecondary}
              disabled={pagination.page === pagination.totalPages}
              onClick={() => fetchEvents(pagination.page + 1)}
            >
              Next
              <IconChevronRight />
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

export default Events;