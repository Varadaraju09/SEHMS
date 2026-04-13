import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../utils/api';
import { formatDateTime } from '../utils/helpers';

/*
  Google Fonts — add to index.html:
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
*/

/* ─── SVG Icons ──────────────────────────────────────────────────────────── */
const IconBack = () => (
  <svg width="13" height="13" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M17 10a.75.75 0 01-.75.75H5.612l4.158 3.96a.75.75 0 11-1.04 1.08l-5.5-5.25a.75.75 0 010-1.08l5.5-5.25a.75.75 0 111.04 1.08L5.612 9.25H16.25A.75.75 0 0117 10z" clipRule="evenodd"/>
  </svg>
);
const IconTeam = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
);
const IconGithub = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
  </svg>
);
const IconDemo = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
    <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
  </svg>
);
const IconSlides = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/>
    <line x1="12" y1="17" x2="12" y2="21"/>
  </svg>
);
const IconEdit = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
  </svg>
);
const IconTrophy = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/>
  </svg>
);
const IconClose = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);
const IconCheck = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);
const IconRocket = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2l8-8-3-3-8 8z"/>
    <path d="M12 15L9 12c1.5-2 3.63-4.5 6-6 2-2 4-3 6-3s1 4-1 6c-1.5 2.37-4 4.5-6 6z"/>
    <circle cx="17.5" cy="6.5" r="1"/>
  </svg>
);

/* ─── Shared classes ─────────────────────────────────────────────────────── */
const glassSubtle = 'bg-white/5 border border-white/10 backdrop-blur-sm';

const btnSecondary =
  'inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-white/15 text-white/70 text-xs font-medium tracking-wide transition-all duration-200 hover:bg-white/10 hover:text-white';

const btnSuccess =
  'inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#64ffda]/20 text-[#64ffda] text-[11px] font-medium tracking-wide transition-all duration-200 hover:bg-[#64ffda]/10 hover:border-[#64ffda]/40 active:scale-[0.98]';

/* ─── Rank medal ─────────────────────────────────────────────────────────── */
const RankMedal = ({ rank }) => {
  const styles = {
    1: { bg: 'bg-amber-400/20 border-amber-400/40',  text: 'text-amber-300'  },
    2: { bg: 'bg-slate-400/15 border-slate-400/30',  text: 'text-slate-300'  },
    3: { bg: 'bg-orange-700/20 border-orange-700/40', text: 'text-orange-400' },
  };
  const s = styles[rank] || { bg: 'bg-white/5 border-white/10', text: 'text-white/40' };
  return (
    <div className={`w-8 h-8 rounded-full border flex items-center justify-center text-[13px] font-bold flex-shrink-0 ${s.bg} ${s.text}`}>
      {rank}
    </div>
  );
};

/* ─── Spinner ────────────────────────────────────────────────────────────── */
const Spinner = ({ size = 44 }) => (
  <div
    className="rounded-full border-2 border-white/10 border-t-[#64ffda] animate-spin"
    style={{ width: size, height: size }}
  />
);

/* ─── Tech tag ───────────────────────────────────────────────────────────── */
const TechTag = ({ label }) => (
  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-medium border border-indigo-400/25 text-indigo-300 bg-indigo-400/10">
    {label}
  </span>
);

/* ─── Submissions ────────────────────────────────────────────────────────── */
const Submissions = () => {
  const { id } = useParams();
  const [event, setEvent]           = useState(null);
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading]       = useState(true);
  const [scoringId, setScoringId]   = useState(null);
  const [scores, setScores]         = useState({});

  useEffect(() => {
    Promise.all([
      api.get(`/events/${id}`),
      api.get(`/events/${id}/submissions`).catch(() => ({ data: { submissions: [] } })),
    ]).then(([evRes, subRes]) => {
      setEvent(evRes.data.event);
      const subs = subRes.data.submissions || [];
      setSubmissions(subs);
      const initial = {};
      subs.forEach(s => { initial[s.id] = { score: s.score ?? '', feedback: s.feedback || '' }; });
      setScores(initial);
    }).catch(() => toast.error('Failed to load'))
    .finally(() => setLoading(false));
  }, [id]);

  const handleScore = async (submissionId) => {
    const { score, feedback } = scores[submissionId] || {};
    const n = parseFloat(score);
    if (score === '' || isNaN(n) || n < 0 || n > 100) {
      return toast.error('Score must be a number between 0 and 100');
    }
    try {
      await api.patch(`/submissions/${submissionId}/score`, { score: n, feedback });
      toast.success('Score saved');
      setScoringId(null);
      setSubmissions(prev =>
        prev.map(s => s.id === submissionId ? { ...s, score: n, feedback } : s)
      );
    } catch { toast.error('Failed to save score'); }
  };

  const setScore    = (id, val) => setScores(p => ({ ...p, [id]: { ...p[id], score: val } }));
  const setFeedback = (id, val) => setScores(p => ({ ...p, [id]: { ...p[id], feedback: val } }));

  if (loading) return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center">
      <Spinner />
    </div>
  );

  const sorted = [...submissions].sort((a, b) => (b.score ?? -1) - (a.score ?? -1));

  const parseTechStack = (raw) => {
    if (!raw) return [];
    try { return typeof raw === 'string' ? JSON.parse(raw) : raw; }
    catch { return []; }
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

      <div className="relative z-10 container mx-auto px-6 lg:px-8 py-10 max-w-5xl">

        {/* Page header */}
        <div className="flex items-start justify-between mb-10">
          <div>
            {/* Breadcrumb */}
            <div className="flex items-center gap-1.5 text-[11px] text-white/35 mb-3">
              <Link to="/dashboard" className="text-[#64ffda]/70 hover:text-[#64ffda] transition-colors duration-150">
                Dashboard
              </Link>
              <span>/</span>
              <span className="truncate max-w-[200px]">{event?.title}</span>
            </div>
            <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#64ffda] mb-2">
              Hackathon
            </p>
            <h1 className="text-3xl font-bold text-white tracking-tight">Project Submissions</h1>
            <p className="text-white/50 text-sm mt-1">
              <span className="text-white/70 font-medium">{submissions.length}</span> submissions received
            </p>
          </div>
          <Link to={`/events/${id}`} className={btnSecondary}>
            <IconBack />
            Back to Event
          </Link>
        </div>

        {/* ── Empty state ──────────────────────────────────────────────── */}
        {submissions.length === 0 ? (
          <div className={`${glassSubtle} rounded-2xl py-20 flex flex-col items-center gap-4 text-center`}>
            <div className="w-12 h-12 rounded-2xl border border-white/10 bg-white/5 flex items-center justify-center text-white/20">
              <IconRocket />
            </div>
            <div>
              <h3 className="text-white font-semibold mb-1">No submissions yet</h3>
              <p className="text-white/40 text-sm">Participants haven't submitted their projects yet.</p>
            </div>
          </div>
        ) : (
          /* ── Submission list ─────────────────────────────────────────── */
          <div className="flex flex-col gap-4">
            {sorted.map((sub, idx) => {
              const techStack   = parseTechStack(sub.tech_stack);
              const isScoring   = scoringId === sub.id;
              const hasScore    = sub.score != null;
              const ranked      = hasScore && idx < 3;

              return (
                <div
                  key={sub.id}
                  className={`${glassSubtle} rounded-2xl p-6 transition-all duration-200 hover:border-white/20 hover:bg-white/8`}
                >
                  <div className="flex items-start gap-5 flex-wrap lg:flex-nowrap">

                    {/* ── Left: project info ───────────────────────────── */}
                    <div className="flex-1 min-w-0 space-y-3">

                      {/* Title + rank */}
                      <div className="flex items-center gap-2.5 flex-wrap">
                        {ranked && <RankMedal rank={idx + 1} />}
                        <h3 className="text-base font-semibold text-white leading-snug">
                          {sub.project_title || 'Untitled Project'}
                        </h3>
                      </div>

                      {/* Description */}
                      {sub.project_description && (
                        <p className="text-[13px] text-white/50 leading-relaxed line-clamp-3">
                          {sub.project_description}
                        </p>
                      )}

                      {/* Team + submitted */}
                      <div className="flex items-center gap-1.5 text-[11px] text-white/40">
                        <span className="text-white/20"><IconTeam /></span>
                        <span className="text-white/60 font-medium">
                          {sub.team_name || sub.participant_name}
                        </span>
                        <span className="text-white/20">·</span>
                        Submitted {formatDateTime(sub.submitted_at)}
                      </div>

                      {/* Tech stack */}
                      {techStack.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {techStack.map((t, i) => <TechTag key={i} label={t} />)}
                        </div>
                      )}

                      {/* Links */}
                      <div className="flex gap-2 flex-wrap">
                        {sub.github_link && (
                          <a href={sub.github_link} target="_blank" rel="noreferrer" className={btnSecondary}>
                            <IconGithub />
                            GitHub
                          </a>
                        )}
                        {sub.demo_link && (
                          <a href={sub.demo_link} target="_blank" rel="noreferrer" className={btnSecondary}>
                            <IconDemo />
                            Live Demo
                          </a>
                        )}
                        {sub.presentation_url && (
                          <a href={sub.presentation_url} target="_blank" rel="noreferrer" className={btnSecondary}>
                            <IconSlides />
                            Slides
                          </a>
                        )}
                      </div>
                    </div>

                    {/* ── Right: score panel ───────────────────────────── */}
                    <div className="w-full lg:w-48 flex-shrink-0 bg-white/5 border border-white/8 rounded-xl p-4 flex flex-col gap-3">

                      {/* Score display */}
                      <div className="text-center pb-3 border-b border-white/8">
                        <div className={`text-4xl font-bold tabular-nums ${hasScore ? 'text-[#64ffda]' : 'text-white/20'}`}>
                          {hasScore ? sub.score : '—'}
                        </div>
                        <div className="text-[10px] text-white/30 mt-0.5">/ 100 points</div>
                      </div>

                      {/* Score form */}
                      {isScoring ? (
                        <div className="flex flex-col gap-2">
                          <input
                            type="number"
                            min="0"
                            max="100"
                            step="0.5"
                            value={scores[sub.id]?.score ?? ''}
                            onChange={e => setScore(sub.id, e.target.value)}
                            placeholder="0 – 100"
                            className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/15 text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-[#64ffda]/50 focus:shadow-[0_0_0_2px_rgba(100,255,218,0.1)] transition-all duration-200 tabular-nums"
                          />
                          <textarea
                            rows={2}
                            value={scores[sub.id]?.feedback ?? ''}
                            onChange={e => setFeedback(sub.id, e.target.value)}
                            placeholder="Feedback (optional)"
                            className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/15 text-white text-[12px] font-light placeholder:text-white/20 focus:outline-none focus:border-[#64ffda]/50 focus:shadow-[0_0_0_2px_rgba(100,255,218,0.1)] transition-all duration-200 resize-none"
                          />
                          <div className="flex gap-1.5">
                            <button
                              onClick={() => handleScore(sub.id)}
                              className={btnSuccess + ' flex-1'}
                            >
                              <IconCheck />
                              Save
                            </button>
                            <button
                              onClick={() => setScoringId(null)}
                              className="w-8 h-8 flex items-center justify-center rounded-lg border border-white/10 text-white/40 hover:text-white hover:bg-white/8 transition-all duration-150"
                            >
                              <IconClose />
                            </button>
                          </div>
                        </div>
                      ) : (
                        <button
                          onClick={() => setScoringId(sub.id)}
                          className="w-full flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg border border-[#64ffda]/20 text-[#64ffda] text-[11px] font-medium tracking-wide transition-all duration-200 hover:bg-[#64ffda]/10 hover:border-[#64ffda]/40"
                        >
                          {hasScore ? <><IconEdit /> Edit Score</> : <><IconTrophy /> Add Score</>}
                        </button>
                      )}

                      {/* Feedback preview */}
                      {sub.feedback && !isScoring && (
                        <p className="text-[10px] text-white/35 italic leading-relaxed border-t border-white/8 pt-2">
                          "{sub.feedback}"
                        </p>
                      )}
                    </div>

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

export default Submissions;