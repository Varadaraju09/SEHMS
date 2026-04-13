import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { eventsAPI } from '../../utils/api';

/* ─── Shared input class strings ─────────────────────────────────────── */
const inputCls  = 'w-full px-3.5 py-2.5 rounded-xl text-sm bg-white/[0.06] border border-white/[0.15] text-white placeholder:text-white/25 outline-none focus:border-teal-400/50 focus:ring-2 focus:ring-teal-400/10 transition-all';
const textareaCls = `${inputCls} resize-y leading-relaxed`;
const labelCls  = 'block text-xs font-medium text-white/50 mb-1.5 tracking-wide';

const AnnouncementForm = ({ eventId, onSuccess }) => {
  const [open,   setOpen]   = useState(false);
  const [saving, setSaving] = useState(false);
  const [form,   setForm]   = useState({ title: '', content: '', is_pinned: false });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.content.trim()) {
      return toast.error('Title and content are required');
    }
    setSaving(true);
    try {
      await eventsAPI.createAnnouncement(eventId, form);
      toast.success('Announcement posted! All registered participants notified.');
      setForm({ title: '', content: '', is_pinned: false });
      setOpen(false);
      if (onSuccess) onSuccess();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to post announcement');
    } finally {
      setSaving(false);
    }
  };

  /* ── Collapsed state — trigger button ── */
  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="w-full py-2.5 px-4 rounded-xl text-sm font-medium bg-white/[0.08] border border-white/[0.15] text-white/60 hover:text-white hover:border-white/30 transition-all cursor-pointer text-left"
      >
        📢 Post Announcement
      </button>
    );
  }

  /* ── Expanded form ── */
  return (
    <div className="mt-4 bg-white/[0.08] border border-teal-400/25 rounded-2xl backdrop-blur-xl shadow-[0_8px_32px_rgba(31,38,135,0.4),inset_0_1px_0_rgba(255,255,255,0.08)] p-5 animate-[fadeIn_0.2s_ease]">

      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h4 className="text-sm font-black text-white">📢 New Announcement</h4>
          <div className="w-6 h-0.5 rounded-full bg-teal-300 mt-1 shadow-[0_0_8px_rgba(100,255,218,0.6)]" />
        </div>
        <button
          onClick={() => setOpen(false)}
          className="w-7 h-7 flex items-center justify-center rounded-lg bg-white/[0.06] border border-white/[0.10] text-white/40 hover:text-white hover:border-white/25 transition-all cursor-pointer text-base leading-none"
        >
          ✕
        </button>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">

        {/* Title */}
        <div>
          <label className={labelCls}>Title *</label>
          <input
            value={form.title}
            onChange={e => setForm(p => ({ ...p, title: e.target.value }))}
            placeholder="e.g. Schedule Update, Important Notice..."
            required
            className={inputCls}
          />
        </div>

        {/* Message */}
        <div>
          <label className={labelCls}>Message *</label>
          <textarea
            value={form.content}
            onChange={e => setForm(p => ({ ...p, content: e.target.value }))}
            rows={4}
            placeholder="Write your announcement here..."
            required
            className={textareaCls}
            style={{ minHeight: 80 }}
          />
        </div>

        {/* Footer row — pin toggle + actions */}
        <div className="flex items-center justify-between pt-1 flex-wrap gap-3">

          {/* Pin toggle */}
          <label className="flex items-center gap-2.5 cursor-pointer select-none group">
            <input
              type="checkbox"
              checked={form.is_pinned}
              onChange={e => setForm(p => ({ ...p, is_pinned: e.target.checked }))}
              className="hidden"
            />
            <span className={`relative inline-flex w-9 h-5 rounded-full border transition-all duration-300 flex-shrink-0 ${
              form.is_pinned
                ? 'bg-teal-400/30 border-teal-400/60 shadow-[0_0_8px_rgba(100,255,218,0.35)]'
                : 'bg-white/10 border-white/20'
            }`}>
              <span className={`absolute top-0.5 w-4 h-4 rounded-full transition-all duration-300 ${
                form.is_pinned
                  ? 'left-[18px] bg-teal-300 shadow-[0_0_6px_rgba(100,255,218,0.5)]'
                  : 'left-0.5 bg-white/40'
              }`} />
            </span>
            <span className="text-xs text-white/50 group-hover:text-white/80 transition-colors">
              📌 Pin this announcement
            </span>
          </label>

          {/* Action buttons */}
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="px-4 py-2 rounded-xl text-xs font-medium bg-white/[0.08] border border-white/[0.15] text-white/60 hover:text-white hover:border-white/30 transition-all cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-4 py-2 rounded-xl text-xs font-medium bg-gradient-to-br from-teal-400/25 to-teal-400/10 border border-teal-400/50 text-teal-300 hover:from-teal-400/35 hover:shadow-[0_0_14px_rgba(100,255,218,0.25)] transition-all disabled:opacity-50 cursor-pointer"
            >
              {saving ? 'Posting…' : 'Post Announcement'}
            </button>
          </div>
        </div>
      </form>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default AnnouncementForm;