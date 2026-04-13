import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { eventsAPI, adminAPI } from '../utils/api';

const TECH_OPTIONS = [
  'React', 'Vue', 'Angular', 'Next.js', 'Node.js', 'Express', 'Django', 'Flask',
  'FastAPI', 'Spring Boot', 'MySQL', 'PostgreSQL', 'MongoDB', 'Firebase', 'Redis',
  'Python', 'JavaScript', 'TypeScript', 'Java', 'Go', 'Rust', 'Swift', 'Kotlin',
  'TensorFlow', 'PyTorch', 'OpenAI', 'LangChain', 'Docker', 'Kubernetes', 'AWS', 'GCP',
];

/* ─── Shared Tailwind class strings ─────────────────────────────────── */
const inputCls = 'w-full px-3.5 py-2.5 rounded-xl text-sm bg-white/[0.06] border border-white/[0.15] text-white placeholder:text-white/25 outline-none focus:border-teal-400/50 focus:ring-2 focus:ring-teal-400/10 transition-all';
const textareaCls = `${inputCls} resize-y leading-relaxed`;
const labelCls = 'block text-xs font-medium text-white/50 mb-1.5 tracking-wide';
const formGroupCls = 'mb-4';

/* ─── Glass card section wrapper ─────────────────────────────────────── */
const FormSection = ({ title, subtitle, children }) => (
  <div className="bg-white/[0.08] border border-white/[0.15] rounded-2xl backdrop-blur-xl shadow-[0_8px_32px_rgba(31,38,135,0.4),inset_0_1px_0_rgba(255,255,255,0.08)] p-5">
    <h2 className="text-[11px] font-medium uppercase tracking-[0.12em] text-teal-300 mb-1 pb-2 border-b border-teal-400/20">
      {title}
    </h2>
    {subtitle && <p className="text-xs text-white/40 mt-2 mb-4">{subtitle}</p>}
    {!subtitle && <div className="mb-4" />}
    {children}
  </div>
);

/* ─── Main component ─────────────────────────────────────────────────── */
const SubmitProject = () => {
  const { id }   = useParams();
  const navigate = useNavigate();

  const [event,        setEvent]        = useState(null);
  const [registration, setRegistration] = useState(null);
  const [loading,      setLoading]      = useState(true);
  const [saving,       setSaving]       = useState(false);

  const [form, setForm] = useState({
    project_title:       '',
    project_description: '',
    github_link:         '',
    demo_link:           '',
    presentation_url:    '',
    tech_stack:          [],
  });

  useEffect(() => {
    eventsAPI.getOne(id)
      .then(r => {
        setEvent(r.data.event);
        setRegistration(r.data.userRegistration);
        if (!r.data.userRegistration) {
          toast.error('You are not registered for this event');
          navigate(`/events/${id}`);
        }
      })
      .catch(() => navigate('/events'))
      .finally(() => setLoading(false));
  }, [id, navigate]);

  const toggleTech = (tech) => {
    setForm(prev => ({
      ...prev,
      tech_stack: prev.tech_stack.includes(tech)
        ? prev.tech_stack.filter(t => t !== tech)
        : [...prev.tech_stack, tech],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.project_title)       return toast.error('Project title is required');
    if (!form.project_description) return toast.error('Project description is required');

    setSaving(true);
    try {
      await adminAPI.submitProject({
        event_id:        id,
        registration_id: registration.id,
        ...form,
      });
      toast.success('Project submitted successfully! 🚀');
      navigate(`/events/${id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Submission failed');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e]">
        <div className="w-12 h-12 rounded-full border-2 border-teal-400/20 border-t-teal-400 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] text-white antialiased py-8 px-5 pb-16">
      <div className="max-w-2xl mx-auto">

        {/* ── Page header ─────────────────────────────────────────── */}
        <div className="mb-7">
          {event?.title && (
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-teal-300 shadow-[0_0_8px_rgba(100,255,218,0.7)] flex-shrink-0" />
              <span className="text-xs text-white/50 tracking-wide">{event.title}</span>
            </div>
          )}
          <div className="w-8 h-0.5 rounded-full bg-teal-300 mb-3 shadow-[0_0_10px_rgba(100,255,218,0.7)]" />
          <h1 className="text-[26px] font-black mb-1.5">Submit Your Project</h1>
          <p className="text-sm text-white/50">Share your work for evaluation</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">

          {/* ── Project Details ────────────────────────────────────── */}
          <FormSection title="Project Details">
            <div className={formGroupCls}>
              <label className={labelCls}>Project Title *</label>
              <input
                value={form.project_title}
                onChange={e => setForm(p => ({ ...p, project_title: e.target.value }))}
                placeholder="e.g. EcoTrack — Carbon Footprint Calculator"
                required
                className={inputCls}
              />
            </div>
            <div className={formGroupCls}>
              <label className={labelCls}>Project Description *</label>
              <textarea
                value={form.project_description}
                onChange={e => setForm(p => ({ ...p, project_description: e.target.value }))}
                rows={5}
                placeholder="Describe your project — the problem it solves, how it works, and what makes it unique..."
                required
                className={textareaCls}
                style={{ minHeight: 100 }}
              />
            </div>
          </FormSection>

          {/* ── Project Links ──────────────────────────────────────── */}
          <FormSection title="Project Links">
            <div className={formGroupCls}>
              <label className={labelCls}>GitHub Repository</label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30 text-sm select-none">⌥</span>
                <input
                  value={form.github_link}
                  onChange={e => setForm(p => ({ ...p, github_link: e.target.value }))}
                  placeholder="https://github.com/yourteam/project"
                  type="url"
                  className={`${inputCls} pl-9`}
                />
              </div>
            </div>
            <div className={formGroupCls}>
              <label className={labelCls}>Live Demo / Deployed URL</label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30 text-sm select-none">🔗</span>
                <input
                  value={form.demo_link}
                  onChange={e => setForm(p => ({ ...p, demo_link: e.target.value }))}
                  placeholder="https://your-demo.vercel.app"
                  type="url"
                  className={`${inputCls} pl-9`}
                />
              </div>
            </div>
            <div className={formGroupCls}>
              <label className={labelCls}>Presentation / Slides URL</label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30 text-sm select-none">📊</span>
                <input
                  value={form.presentation_url}
                  onChange={e => setForm(p => ({ ...p, presentation_url: e.target.value }))}
                  placeholder="https://docs.google.com/presentation/..."
                  type="url"
                  className={`${inputCls} pl-9`}
                />
              </div>
            </div>
          </FormSection>

          {/* ── Tech Stack ─────────────────────────────────────────── */}
          <FormSection
            title="Tech Stack"
            subtitle="Select the technologies used in your project"
          >
            <div className="flex flex-wrap gap-2">
              {TECH_OPTIONS.map(tech => {
                const selected = form.tech_stack.includes(tech);
                return (
                  <button
                    key={tech}
                    type="button"
                    onClick={() => toggleTech(tech)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all duration-150 cursor-pointer ${
                      selected
                        ? 'bg-teal-400/20 border-teal-400/50 text-teal-300 shadow-[0_0_10px_rgba(100,255,218,0.2)]'
                        : 'bg-white/[0.05] border-white/[0.15] text-white/50 hover:text-white hover:border-white/30'
                    }`}
                  >
                    {tech}
                  </button>
                );
              })}
            </div>

            {form.tech_stack.length > 0 && (
              <div className="mt-4 pt-3 border-t border-white/[0.08]">
                <span className="text-xs text-white/40">Selected: </span>
                <span className="text-xs text-teal-300 font-medium">
                  {form.tech_stack.join(', ')}
                </span>
              </div>
            )}
          </FormSection>

          {/* ── Form actions ──────────────────────────────────────── */}
          <div className="flex items-center justify-end gap-3 mt-1">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="px-5 py-2.5 rounded-xl text-sm font-medium bg-white/[0.08] border border-white/[0.15] text-white/60 hover:text-white hover:border-white/30 transition-all cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-7 py-2.5 rounded-xl text-sm font-medium bg-gradient-to-br from-teal-400/25 to-teal-400/10 border border-teal-400/50 text-teal-300 hover:from-teal-400/35 hover:shadow-[0_0_18px_rgba(100,255,218,0.25)] transition-all disabled:opacity-50 cursor-pointer"
            >
              {saving ? 'Submitting…' : '🚀 Submit Project'}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default SubmitProject;