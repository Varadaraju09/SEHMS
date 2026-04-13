import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { collegesAPI } from '../utils/api';

/*
  Google Fonts — add to index.html:
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
*/

/* ─── SVG Icons ──────────────────────────────────────────────────────────── */
const IconLocation = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
  </svg>
);
const IconGlobe = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <line x1="2" y1="12" x2="22" y2="12"/>
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
  </svg>
);
const IconEdit = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
  </svg>
);
const IconPlus = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);
const IconClose = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);
const IconBack = () => (
  <svg width="13" height="13" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M17 10a.75.75 0 01-.75.75H5.612l4.158 3.96a.75.75 0 11-1.04 1.08l-5.5-5.25a.75.75 0 010-1.08l5.5-5.25a.75.75 0 111.04 1.08L5.612 9.25H16.25A.75.75 0 0117 10z" clipRule="evenodd"/>
  </svg>
);
const IconCollege = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
    <polyline points="9 22 9 12 15 12 15 22"/>
  </svg>
);

/* ─── Shared classes ─────────────────────────────────────────────────────── */
const glassSubtle =
  'bg-white/5 border border-white/10 backdrop-blur-sm';

const btnPrimary =
  'inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#64ffda] text-slate-900 font-semibold text-xs tracking-wide transition-all duration-200 hover:bg-[#4de8c4] hover:shadow-[0_0_20px_rgba(100,255,218,0.4)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none';

const btnSecondary =
  'inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/15 text-white/70 text-xs font-medium tracking-wide transition-all duration-200 hover:bg-white/10 hover:text-white';

const inputCls =
  'w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white text-sm font-light placeholder:text-white/25 focus:outline-none focus:border-[#64ffda]/60 focus:shadow-[0_0_0_3px_rgba(100,255,218,0.12)] transition-all duration-200';

/* ─── Field label ────────────────────────────────────────────────────────── */
const FieldLabel = ({ htmlFor, children, required = false, hint }) => (
  <div className="mb-2">
    <label
      htmlFor={htmlFor}
      className="block text-[10px] font-medium tracking-[0.18em] uppercase"
      style={{ color: required ? '#64ffda' : 'rgba(255,255,255,0.3)' }}
    >
      {children}
      {required && <span className="text-red-400 ml-0.5">*</span>}
    </label>
    {hint && <p className="text-[10px] text-white/25 mt-0.5">{hint}</p>}
  </div>
);

/* ─── Status badge ───────────────────────────────────────────────────────── */
const StatusBadge = ({ active }) => (
  <span
    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-medium tracking-wide border ${
      active
        ? 'border-[#64ffda]/30 text-[#64ffda] bg-[#64ffda]/10'
        : 'border-white/15 text-white/40 bg-white/5'
    }`}
  >
    {active ? 'Active' : 'Inactive'}
  </span>
);

/* ─── Spinner ────────────────────────────────────────────────────────────── */
const Spinner = ({ size = 44 }) => (
  <div
    className="rounded-full border-2 border-white/10 border-t-[#64ffda] animate-spin flex-shrink-0"
    style={{ width: size, height: size }}
  />
);

/* ─── CollegeManagement ──────────────────────────────────────────────────── */
const CollegeManagement = () => {
  const [colleges, setColleges] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing]   = useState(null);
  const [saving, setSaving]     = useState(false);

  const [form, setForm] = useState({
    name: '', code: '', city: '', state: '', address: '', website: '', is_active: true,
  });

  useEffect(() => { loadColleges(); }, []);

  const loadColleges = async () => {
    setLoading(true);
    try {
      const { data } = await collegesAPI.getAll();
      setColleges(data.colleges);
    } catch { toast.error('Failed to load colleges'); }
    finally { setLoading(false); }
  };

  const openCreate = () => {
    setEditing(null);
    setForm({ name: '', code: '', city: '', state: '', address: '', website: '', is_active: true });
    setShowForm(true);
  };

  const openEdit = (college) => {
    setEditing(college);
    setForm({
      name: college.name, code: college.code,
      city: college.city || '', state: college.state || '',
      address: college.address || '', website: college.website || '',
      is_active: college.is_active,
    });
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.code) return toast.error('Name and code are required');
    setSaving(true);
    try {
      if (editing) {
        await collegesAPI.update(editing.id, form);
        toast.success('College updated');
      } else {
        await collegesAPI.create(form);
        toast.success('College created');
      }
      setShowForm(false);
      loadColleges();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save');
    } finally { setSaving(false); }
  };

  const set = (key) => (e) =>
    setForm(p => ({ ...p, [key]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));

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

      {/* ── Modal ─────────────────────────────────────────────────────── */}
      {showForm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center px-5 py-10"
          style={{ background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(6px)' }}
          onClick={() => setShowForm(false)}
        >
          <div
            className="w-full max-w-lg bg-slate-900 border border-white/15 rounded-2xl shadow-[0_24px_64px_rgba(0,0,0,0.6)] overflow-hidden animate-[regCardIn_0.35s_cubic-bezier(0.22,1,0.36,1)_forwards]"
            onClick={e => e.stopPropagation()}
          >
            {/* Modal header */}
            <div className="flex items-center justify-between px-7 py-5 border-b border-white/8">
              <div>
                <p className="text-[9px] font-semibold tracking-[0.2em] uppercase text-[#64ffda] mb-0.5">
                  {editing ? 'Edit Record' : 'New Record'}
                </p>
                <h2 className="text-base font-semibold text-white tracking-tight">
                  {editing ? 'Edit College' : 'Add New College'}
                </h2>
              </div>
              <button
                onClick={() => setShowForm(false)}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-white/40 hover:text-white hover:bg-white/8 transition-all duration-150"
              >
                <IconClose />
              </button>
            </div>

            {/* Modal form */}
            <form onSubmit={handleSubmit} className="px-7 py-6 space-y-4">

              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2 sm:col-span-1">
                  <FieldLabel htmlFor="cm-name" required>College Name</FieldLabel>
                  <input
                    id="cm-name"
                    value={form.name}
                    onChange={set('name')}
                    placeholder="MIT Institute of Technology"
                    required
                    className={inputCls}
                  />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <FieldLabel htmlFor="cm-code" required hint="Unique short code, e.g. IITB, VIT-CH">
                    College Code
                  </FieldLabel>
                  <input
                    id="cm-code"
                    value={form.code}
                    onChange={e => setForm(p => ({ ...p, code: e.target.value.toUpperCase() }))}
                    placeholder="MIT-IND"
                    required
                    maxLength={20}
                    className={inputCls + ' font-mono tracking-widest'}
                  />
                </div>
              </div>

              <div>
                <FieldLabel htmlFor="cm-address">Address</FieldLabel>
                <input
                  id="cm-address"
                  value={form.address}
                  onChange={set('address')}
                  placeholder="123 Campus Road"
                  className={inputCls}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <FieldLabel htmlFor="cm-city">City</FieldLabel>
                  <input
                    id="cm-city"
                    value={form.city}
                    onChange={set('city')}
                    placeholder="Mumbai"
                    className={inputCls}
                  />
                </div>
                <div>
                  <FieldLabel htmlFor="cm-state">State</FieldLabel>
                  <input
                    id="cm-state"
                    value={form.state}
                    onChange={set('state')}
                    placeholder="Maharashtra"
                    className={inputCls}
                  />
                </div>
              </div>

              <div>
                <FieldLabel htmlFor="cm-website">Website</FieldLabel>
                <input
                  id="cm-website"
                  type="url"
                  value={form.website}
                  onChange={set('website')}
                  placeholder="https://college.edu"
                  className={inputCls}
                />
              </div>

              {/* Active toggle (edit only) */}
              {editing && (
                <label className="flex items-center gap-3 cursor-pointer group">
                  <div className="relative">
                    <input
                      type="checkbox"
                      checked={form.is_active}
                      onChange={set('is_active')}
                      className="sr-only peer"
                    />
                    <div className="w-9 h-5 rounded-full border border-white/15 bg-white/5 peer-checked:bg-[#64ffda]/20 peer-checked:border-[#64ffda]/40 transition-all duration-200" />
                    <div className="absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white/30 peer-checked:bg-[#64ffda] peer-checked:translate-x-4 transition-all duration-200" />
                  </div>
                  <span className="text-sm text-white/50 group-hover:text-white/80 transition-colors duration-150 font-light">
                    College is active
                  </span>
                </label>
              )}

              {/* Footer */}
              <div className="flex gap-3 pt-2 border-t border-white/8">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className={btnSecondary}
                >
                  Cancel
                </button>
                <button type="submit" disabled={saving} className={btnPrimary + ' flex-1 justify-center'}>
                  {saving && (
                    <span className="w-3.5 h-3.5 rounded-full border-2 border-slate-900/30 border-t-slate-900 animate-spin flex-shrink-0" />
                  )}
                  {saving ? 'Saving…' : editing ? 'Update College' : 'Add College'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── Main content ──────────────────────────────────────────────── */}
      <div className="relative z-10 container mx-auto px-6 lg:px-8 py-10 max-w-7xl">

        {/* Page header */}
        <div className="flex items-start justify-between mb-10">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#64ffda] mb-2">
              Platform Management
            </p>
            <h1 className="text-3xl font-bold text-white tracking-tight">College Management</h1>
            <p className="text-white/50 text-sm mt-1">Add and manage colleges on the platform</p>
          </div>
          <div className="flex gap-3">
            <Link to="/admin" className={btnSecondary}>
              <IconBack />
              Admin Panel
            </Link>
            <button onClick={openCreate} className={btnPrimary}>
              <IconPlus />
              Add College
            </button>
          </div>
        </div>

        {/* ── College grid ─────────────────────────────────────────── */}
        {colleges.length === 0 ? (
          <div className={`${glassSubtle} rounded-2xl py-20 flex flex-col items-center gap-4 text-center`}>
            <div className="w-14 h-14 rounded-2xl border border-white/10 bg-white/5 flex items-center justify-center text-white/20">
              <IconCollege />
            </div>
            <div>
              <h3 className="text-white font-semibold mb-1">No colleges yet</h3>
              <p className="text-white/40 text-sm">Add your first college to get started</p>
            </div>
            <button onClick={openCreate} className={btnPrimary + ' mt-2'}>
              <IconPlus />
              Add College
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {colleges.map(college => (
              <div
                key={college.id}
                className={`${glassSubtle} rounded-2xl p-5 flex flex-col gap-4 transition-all duration-200 hover:border-white/20 hover:bg-white/8 ${
                  !college.is_active ? 'opacity-50' : ''
                }`}
              >
                {/* Card header */}
                <div className="flex items-start gap-3">
                  <div className="w-11 h-11 rounded-xl bg-[#64ffda]/10 border border-[#64ffda]/20 flex items-center justify-center text-[#64ffda] text-base font-bold flex-shrink-0">
                    {college.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold text-white leading-snug truncate">{college.name}</h3>
                    <span className="inline-block mt-0.5 text-[10px] font-mono tracking-widest text-white/35 bg-white/5 border border-white/8 px-2 py-0.5 rounded">
                      {college.code}
                    </span>
                  </div>
                  <StatusBadge active={college.is_active} />
                </div>

                {/* Details */}
                <div className="flex flex-col gap-1.5">
                  {(college.city || college.state) && (
                    <div className="flex items-center gap-2 text-[11px] text-white/40">
                      <span className="text-white/20"><IconLocation /></span>
                      {[college.city, college.state].filter(Boolean).join(', ')}
                    </div>
                  )}
                  {college.website && (
                    <div className="flex items-center gap-2 text-[11px]">
                      <span className="text-white/20"><IconGlobe /></span>
                      <a
                        href={college.website}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[#64ffda]/70 hover:text-[#64ffda] transition-colors duration-150 truncate"
                      >
                        {college.website.replace(/^https?:\/\//, '')}
                      </a>
                    </div>
                  )}
                </div>

                {/* Divider */}
                <div className="h-px bg-white/6" />

                {/* Stats + action */}
                <div className="flex items-center justify-between">
                  <div className="flex gap-5">
                    <div>
                      <div className="text-base font-bold text-white">{college.events_count ?? 0}</div>
                      <div className="text-[10px] text-white/30 font-medium tracking-wide">Events</div>
                    </div>
                    <div>
                      <div className="text-base font-bold text-white">{college.admin_count ?? 0}</div>
                      <div className="text-[10px] text-white/30 font-medium tracking-wide">Admins</div>
                    </div>
                  </div>
                  <button
                    onClick={() => openEdit(college)}
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-white/10 text-white/50 text-xs font-medium hover:bg-white/10 hover:text-white hover:border-white/20 transition-all duration-200"
                  >
                    <IconEdit />
                    Edit
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Keyframes */}
      <style>{`
        @keyframes regCardIn {
          from { opacity: 0; transform: translateY(20px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </div>
  );
};

export default CollegeManagement;