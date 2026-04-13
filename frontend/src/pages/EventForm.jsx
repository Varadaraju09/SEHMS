import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { eventsAPI, collegesAPI } from '../utils/api';
import { useAuth } from '../context/AuthContext';

/* ─── Shared Tailwind class strings ─────────────────────────────────── */
const inputCls = 'w-full px-3.5 py-2.5 rounded-xl text-sm bg-white/[0.06] border border-white/[0.15] text-white placeholder:text-white/25 outline-none focus:border-teal-400/50 focus:ring-2 focus:ring-teal-400/10 transition-all';
const selectCls = `${inputCls} appearance-none cursor-pointer`;
const textareaCls = `${inputCls} resize-y leading-relaxed`;
const labelCls = 'block text-xs font-medium text-white/50 mb-1.5 tracking-wide';
const formGroupCls = 'mb-4';

/* ─── Glass card section wrapper ─────────────────────────────────────── */
const FormSection = ({ title, children }) => (
  <div className="bg-white/[0.08] border border-white/[0.15] rounded-2xl backdrop-blur-xl shadow-[0_8px_32px_rgba(31,38,135,0.4),inset_0_1px_0_rgba(255,255,255,0.08)] p-5 mb-4">
    <h2 className="text-[11px] font-medium uppercase tracking-[0.12em] text-teal-300 mb-4 pb-2 border-b border-teal-400/20">
      {title}
    </h2>
    {children}
  </div>
);

/* ─── Custom animated toggle ─────────────────────────────────────────── */
const Toggle = ({ name, checked, onChange, children }) => (
  <label className="flex items-center gap-3 cursor-pointer select-none group">
    <input type="checkbox" name={name} checked={checked} onChange={onChange} className="hidden" />
    <span className={`relative inline-flex w-9 h-5 rounded-full border transition-all duration-300 flex-shrink-0 ${
      checked
        ? 'bg-teal-400/30 border-teal-400/60 shadow-[0_0_8px_rgba(100,255,218,0.35)]'
        : 'bg-white/10 border-white/20'
    }`}>
      <span className={`absolute top-0.5 w-4 h-4 rounded-full transition-all duration-300 ${
        checked
          ? 'left-[18px] bg-teal-300 shadow-[0_0_6px_rgba(100,255,218,0.5)]'
          : 'left-0.5 bg-white/40'
      }`} />
    </span>
    <span className="text-sm text-white/70 group-hover:text-white transition-colors">{children}</span>
  </label>
);

/* ─── Main component ─────────────────────────────────────────────────── */
const EventForm = () => {
  const { id }      = useParams();
  const navigate    = useNavigate();
  const { isAdmin } = useAuth();
  const isEdit      = Boolean(id);

  const [loading,       setLoading]       = useState(false);
  const [colleges,      setColleges]      = useState([]);
  const [banner,        setBanner]        = useState(null);
  const [bannerPreview, setBannerPreview] = useState(null);

  const [form, setForm] = useState({
    title: '', description: '', event_type: 'hackathon', college_id: '',
    venue: '', venue_address: '', is_online: false, meeting_link: '',
    start_date: '', end_date: '', registration_deadline: '',
    max_participants: 0, is_team_event: false, min_team_size: 1, max_team_size: 4,
    registration_fee: 0, prize_pool: '', tags: '',
    requirements: '', rules: '', contact_email: '', contact_phone: '', is_public: true,
  });

  useEffect(() => {
    if (isAdmin) {
      collegesAPI.getAll().then(r => setColleges(r.data.colleges)).catch(() => {});
    }
    if (isEdit) {
      eventsAPI.getOne(id).then(r => {
        const e = r.data.event;
        setForm({
          ...e,
          tags:                  Array.isArray(e.tags) ? e.tags.join(', ') : '',
          start_date:            e.start_date?.slice(0, 16),
          end_date:              e.end_date?.slice(0, 16),
          registration_deadline: e.registration_deadline?.slice(0, 16) || '',
        });
        if (e.banner_url) setBannerPreview(`http://localhost:5000${e.banner_url}`);
      }).catch(() => navigate('/dashboard'));
    }
  }, [id, isEdit, isAdmin, navigate]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleBannerChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setBanner(file);
      setBannerPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.start_date || !form.end_date)
      return toast.error('Please fill required fields');
    if (new Date(form.end_date) < new Date(form.start_date))
      return toast.error('End date must be after start date');

    setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => { if (v !== null && v !== undefined) fd.append(k, v); });
      if (form.tags) {
        const tagsArr = form.tags.split(',').map(t => t.trim()).filter(Boolean);
        fd.set('tags', JSON.stringify(tagsArr));
      }
      if (banner) fd.append('banner', banner);

      if (isEdit) {
        await eventsAPI.update(id, fd);
        toast.success('Event updated successfully!');
        navigate(`/events/${id}`);
      } else {
        const r = await eventsAPI.create(fd);
        toast.success('Event created! Pending admin approval.');
        navigate(`/events/${r.data.event.id}`);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save event');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] text-white antialiased py-8 px-5">
      <div className="max-w-2xl mx-auto">

        {/* ── Page header ─────────────────────────────────────────── */}
        <div className="mb-7">
          <div className="w-8 h-0.5 rounded-full bg-teal-300 mb-3 shadow-[0_0_10px_rgba(100,255,218,0.7)]" />
          <h1 className="text-[26px] font-black mb-1.5">
            {isEdit ? 'Edit Event' : 'Create New Event'}
          </h1>
          <p className="text-sm text-white/50">
            {isEdit ? 'Update your event details' : 'Fill in the details to create a new event'}
          </p>
        </div>

        <form onSubmit={handleSubmit}>

          {/* ── Basic Information ──────────────────────────────────── */}
          <FormSection title="Basic Information">

            {isAdmin && (
              <div className={formGroupCls}>
                <label className={labelCls}>College *</label>
                <div className="relative">
                  <select name="college_id" value={form.college_id} onChange={handleChange} required className={selectCls}>
                    <option value="">Select College</option>
                    {colleges.map(c => <option key={c.id} value={c.id} className="bg-[#1a1a2e]">{c.name}</option>)}
                  </select>
                  <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-teal-300 text-xs">▾</span>
                </div>
              </div>
            )}

            <div className={formGroupCls}>
              <label className={labelCls}>Event Title *</label>
              <input name="title" value={form.title} onChange={handleChange} placeholder="e.g. HackFest 2025" required className={inputCls} />
            </div>

            <div className={formGroupCls}>
              <label className={labelCls}>Event Type *</label>
              <div className="relative">
                <select name="event_type" value={form.event_type} onChange={handleChange} className={selectCls}>
                  {['hackathon','workshop','seminar','cultural','sports','tech_talk','competition','other'].map(t => (
                    <option key={t} value={t} className="bg-[#1a1a2e]">{t.replace('_',' ').toUpperCase()}</option>
                  ))}
                </select>
                <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-teal-300 text-xs">▾</span>
              </div>
            </div>

            <div className={formGroupCls}>
              <label className={labelCls}>Description *</label>
              <textarea name="description" value={form.description} onChange={handleChange} rows={5} placeholder="Describe your event in detail..." required className={textareaCls} />
            </div>

            {/* Banner upload */}
            <div className={formGroupCls}>
              <label className={labelCls}>Event Banner</label>
              {bannerPreview && (
                <img src={bannerPreview} alt="Banner preview" className="w-full max-h-44 object-cover rounded-xl border border-white/[0.15] mb-3" />
              )}
              <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium bg-white/[0.08] border border-white/[0.15] text-white/60 hover:text-white hover:border-white/30 cursor-pointer transition-all">
                📷 {bannerPreview ? 'Change Banner' : 'Upload Banner'}
                <input type="file" accept="image/*" onChange={handleBannerChange} className="hidden" />
              </label>
            </div>
          </FormSection>

          {/* ── Date & Location ────────────────────────────────────── */}
          <FormSection title="Date & Location">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label className={labelCls}>Start Date & Time *</label>
                <input type="datetime-local" name="start_date" value={form.start_date} onChange={handleChange} required className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>End Date & Time *</label>
                <input type="datetime-local" name="end_date" value={form.end_date} onChange={handleChange} required className={inputCls} />
              </div>
            </div>

            <div className={formGroupCls}>
              <label className={labelCls}>Registration Deadline</label>
              <input type="datetime-local" name="registration_deadline" value={form.registration_deadline} onChange={handleChange} className={inputCls} />
            </div>

            <div className="mb-4">
              <Toggle name="is_online" checked={form.is_online} onChange={handleChange}>
                Online Event
              </Toggle>
            </div>

            {form.is_online ? (
              <div className={formGroupCls}>
                <label className={labelCls}>Meeting Link</label>
                <input name="meeting_link" value={form.meeting_link} onChange={handleChange} placeholder="https://meet.google.com/..." className={inputCls} />
              </div>
            ) : (
              <>
                <div className={formGroupCls}>
                  <label className={labelCls}>Venue Name</label>
                  <input name="venue" value={form.venue} onChange={handleChange} placeholder="Main Auditorium, Lab A2..." className={inputCls} />
                </div>
                <div className={formGroupCls}>
                  <label className={labelCls}>Venue Address</label>
                  <textarea name="venue_address" value={form.venue_address} onChange={handleChange} rows={2} placeholder="Full address..." className={textareaCls} />
                </div>
              </>
            )}
          </FormSection>

          {/* ── Participation Details ──────────────────────────────── */}
          <FormSection title="Participation Details">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label className={labelCls}>Max Participants (0 = unlimited)</label>
                <input type="number" name="max_participants" value={form.max_participants} onChange={handleChange} min="0" className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Registration Fee (₹)</label>
                <input type="number" name="registration_fee" value={form.registration_fee} onChange={handleChange} min="0" step="0.01" placeholder="0 = Free" className={inputCls} />
              </div>
            </div>

            <div className="mb-4">
              <Toggle name="is_team_event" checked={form.is_team_event} onChange={handleChange}>
                Team Event
              </Toggle>
            </div>

            {form.is_team_event && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className={labelCls}>Min Team Size</label>
                  <input type="number" name="min_team_size" value={form.min_team_size} onChange={handleChange} min="1" className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Max Team Size</label>
                  <input type="number" name="max_team_size" value={form.max_team_size} onChange={handleChange} min="1" className={inputCls} />
                </div>
              </div>
            )}

            <div className={formGroupCls}>
              <label className={labelCls}>Prize Pool</label>
              <input name="prize_pool" value={form.prize_pool} onChange={handleChange} placeholder="e.g. ₹1,00,000 in prizes" className={inputCls} />
            </div>
          </FormSection>

          {/* ── Rules & Requirements ───────────────────────────────── */}
          <FormSection title="Rules & Requirements">
            <div className={formGroupCls}>
              <label className={labelCls}>Requirements</label>
              <textarea name="requirements" value={form.requirements} onChange={handleChange} rows={3} placeholder="Prerequisites, tools needed, etc." className={textareaCls} />
            </div>
            <div className={formGroupCls}>
              <label className={labelCls}>Rules</label>
              <textarea name="rules" value={form.rules} onChange={handleChange} rows={3} placeholder="Event rules and code of conduct..." className={textareaCls} />
            </div>
            <div className={formGroupCls}>
              <label className={labelCls}>Tags (comma separated)</label>
              <input name="tags" value={form.tags} onChange={handleChange} placeholder="AI, Web3, HealthTech, React" className={inputCls} />
              <span className="text-[11px] text-white/35 mt-1.5 block">These help students find your event</span>
            </div>
          </FormSection>

          {/* ── Contact Information ────────────────────────────────── */}
          <FormSection title="Contact Information">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label className={labelCls}>Contact Email</label>
                <input type="email" name="contact_email" value={form.contact_email} onChange={handleChange} placeholder="events@college.edu" className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Contact Phone</label>
                <input name="contact_phone" value={form.contact_phone} onChange={handleChange} placeholder="+91 98765 43210" className={inputCls} />
              </div>
            </div>
            <Toggle name="is_public" checked={form.is_public} onChange={handleChange}>
              Make event publicly visible
            </Toggle>
          </FormSection>

          {/* ── Form actions ──────────────────────────────────────── */}
          <div className="flex items-center justify-end gap-3 mt-2">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="px-5 py-2.5 rounded-xl text-sm font-medium bg-white/[0.08] border border-white/[0.15] text-white/60 hover:text-white hover:border-white/30 transition-all cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-7 py-2.5 rounded-xl text-sm font-medium bg-gradient-to-br from-teal-400/25 to-teal-400/10 border border-teal-400/50 text-teal-300 hover:from-teal-400/35 hover:shadow-[0_0_18px_rgba(100,255,218,0.25)] transition-all disabled:opacity-50 cursor-pointer"
            >
              {loading ? 'Saving…' : isEdit ? 'Update Event' : 'Create Event'}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default EventForm;