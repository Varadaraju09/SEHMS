import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../utils/api';
import { getInitials, getAvatarColor, formatDate } from '../utils/helpers';

/*
  Google Fonts — add to index.html:
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
*/

/* ─── SVG Icons ──────────────────────────────────────────────────────────── */
const IconUser = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
    <circle cx="12" cy="7" r="4"/>
  </svg>
);
const IconLock = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
  </svg>
);
const IconCalendar = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/>
    <line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
  </svg>
);

/* ─── Shared classes ─────────────────────────────────────────────────────── */
const glassSubtle = 'bg-white/5 border border-white/10 backdrop-blur-sm';

const btnPrimary =
  'inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#64ffda] text-slate-900 font-semibold text-xs tracking-wide transition-all duration-200 hover:bg-[#4de8c4] hover:shadow-[0_0_20px_rgba(100,255,218,0.4)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none';

const inputCls =
  'w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white text-sm font-light placeholder:text-white/25 focus:outline-none focus:border-[#64ffda]/60 focus:shadow-[0_0_0_3px_rgba(100,255,218,0.12)] transition-all duration-200';

const selectCls =
  'w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white text-sm font-light focus:outline-none focus:border-[#64ffda]/60 focus:shadow-[0_0_0_3px_rgba(100,255,218,0.12)] transition-all duration-200 appearance-none cursor-pointer';

/* ─── Field label ────────────────────────────────────────────────────────── */
const FieldLabel = ({ htmlFor, children }) => (
  <label
    htmlFor={htmlFor}
    className="block text-[10px] font-medium tracking-[0.18em] uppercase text-[#64ffda] mb-2"
  >
    {children}
  </label>
);

/* ─── Role badge ─────────────────────────────────────────────────────────── */
const RoleBadge = ({ role }) => {
  const map = {
    super_admin:   'border-pink-400/30 text-pink-300 bg-pink-400/10',
    college_admin: 'border-indigo-400/30 text-indigo-300 bg-indigo-400/10',
    student:       'border-[#64ffda]/30 text-[#64ffda] bg-[#64ffda]/10',
  };
  const cls = map[role] || 'border-white/15 text-white/40 bg-white/5';
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-medium tracking-wide border capitalize ${cls}`}>
      {role?.replace('_', ' ')}
    </span>
  );
};

/* ─── Profile ────────────────────────────────────────────────────────────── */
const Profile = () => {
  const { user, updateUser } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [saving, setSaving]       = useState(false);

  const [profileForm, setProfileForm] = useState({
    name:          user?.name          || '',
    phone:         user?.phone         || '',
    department:    user?.department    || '',
    year_of_study: user?.year_of_study || '',
    student_id:    user?.student_id    || '',
  });

  const [pwForm, setPwForm] = useState({
    currentPassword: '', newPassword: '', confirmPassword: '',
  });

  const setP  = (key) => (e) => setProfileForm(p => ({ ...p, [key]: e.target.value }));
  const setPw = (key) => (e) => setPwForm(p => ({ ...p, [key]: e.target.value }));

  const handleProfileSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const fd = new FormData();
      Object.entries(profileForm).forEach(([k, v]) => { if (v) fd.append(k, v); });
      const { data } = await authAPI.updateProfile(fd);
      updateUser(data.user);
      toast.success('Profile updated');
    } catch { toast.error('Update failed'); }
    finally { setSaving(false); }
  };

  const handlePwSave = async (e) => {
    e.preventDefault();
    if (pwForm.newPassword !== pwForm.confirmPassword) return toast.error('Passwords do not match');
    if (pwForm.newPassword.length < 6) return toast.error('Password must be at least 6 characters');
    setSaving(true);
    try {
      await authAPI.changePassword({ currentPassword: pwForm.currentPassword, newPassword: pwForm.newPassword });
      toast.success('Password changed');
      setPwForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) { toast.error(err.response?.data?.message || 'Failed to change password'); }
    finally { setSaving(false); }
  };

  const TABS = [
    { key: 'profile',  label: 'Edit Profile',     icon: <IconUser /> },
    { key: 'security', label: 'Change Password',   icon: <IconLock /> },
  ];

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

      <div className="relative z-10 container mx-auto px-6 lg:px-8 py-10 max-w-2xl">

        {/* Page heading */}
        <div className="mb-8">
          <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#64ffda] mb-2">
            Account
          </p>
          <h1 className="text-3xl font-bold text-white tracking-tight">Profile</h1>
        </div>

        {/* ── Profile header card ──────────────────────────────────────── */}
        <div className={`${glassSubtle} rounded-2xl p-6 flex items-center gap-5 mb-6 relative overflow-hidden`}>
          {/* Subtle teal accent line */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-px bg-gradient-to-r from-transparent via-[#64ffda]/40 to-transparent" />

          {/* Avatar */}
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center text-xl font-bold text-white flex-shrink-0 border border-white/10"
            style={{ background: getAvatarColor(user?.name) }}
          >
            {getInitials(user?.name)}
          </div>

          {/* Name + meta */}
          <div className="flex-1 min-w-0">
            <h2 className="text-lg font-bold text-white tracking-tight truncate">{user?.name}</h2>
            <p className="text-[12px] text-white/45 mb-2.5">{user?.email}</p>
            <div className="flex flex-wrap gap-1.5">
              <RoleBadge role={user?.role} />
              {user?.college_name && (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-medium tracking-wide border border-white/15 text-white/40 bg-white/5">
                  {user.college_name}
                </span>
              )}
              {user?.department && (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-medium tracking-wide border border-white/15 text-white/40 bg-white/5">
                  {user.department}
                </span>
              )}
            </div>
          </div>

          {/* Timestamps */}
          <div className="flex flex-col gap-3 flex-shrink-0 text-right">
            <div>
              <div className="flex items-center justify-end gap-1 text-[10px] text-white/25 mb-0.5">
                <IconCalendar />
                Member since
              </div>
              <div className="text-[12px] text-white/60 font-medium">{formatDate(user?.created_at)}</div>
            </div>
            {user?.last_login && (
              <div>
                <div className="flex items-center justify-end gap-1 text-[10px] text-white/25 mb-0.5">
                  <IconCalendar />
                  Last login
                </div>
                <div className="text-[12px] text-white/60 font-medium">{formatDate(user?.last_login)}</div>
              </div>
            )}
          </div>
        </div>

        {/* ── Tabs ─────────────────────────────────────────────────────── */}
        <div className="flex gap-1 p-1 rounded-xl bg-white/5 border border-white/10 mb-6 w-fit">
          {TABS.map(t => {
            const active = activeTab === t.key;
            return (
              <button
                key={t.key}
                onClick={() => setActiveTab(t.key)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium tracking-wide transition-all duration-200 ${
                  active
                    ? 'bg-[#64ffda] text-slate-900 shadow-[0_0_14px_rgba(100,255,218,0.25)]'
                    : 'text-white/50 hover:text-white hover:bg-white/8'
                }`}
              >
                {t.icon}
                {t.label}
              </button>
            );
          })}
        </div>

        {/* ── Edit Profile tab ─────────────────────────────────────────── */}
        {activeTab === 'profile' && (
          <div className={`${glassSubtle} rounded-2xl p-7`}>
            <form onSubmit={handleProfileSave} className="space-y-5">

              <div>
                <FieldLabel htmlFor="pf-name">Full Name</FieldLabel>
                <input
                  id="pf-name"
                  value={profileForm.name}
                  onChange={setP('name')}
                  placeholder="Your full name"
                  className={inputCls}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <FieldLabel htmlFor="pf-phone">Phone</FieldLabel>
                  <input
                    id="pf-phone"
                    value={profileForm.phone}
                    onChange={setP('phone')}
                    placeholder="+91 98765 43210"
                    className={inputCls}
                  />
                </div>

                {user?.role === 'student' && (
                  <>
                    <div>
                      <FieldLabel htmlFor="pf-sid">Student ID</FieldLabel>
                      <input
                        id="pf-sid"
                        value={profileForm.student_id}
                        onChange={setP('student_id')}
                        placeholder="STU2024001"
                        className={inputCls + ' font-mono tracking-widest'}
                      />
                    </div>
                    <div>
                      <FieldLabel htmlFor="pf-dept">Department</FieldLabel>
                      <input
                        id="pf-dept"
                        value={profileForm.department}
                        onChange={setP('department')}
                        placeholder="Computer Science"
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <FieldLabel htmlFor="pf-year">Year of Study</FieldLabel>
                      <div className="relative">
                        <select
                          id="pf-year"
                          value={profileForm.year_of_study}
                          onChange={setP('year_of_study')}
                          className={selectCls}
                          style={{
                            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2364ffda' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E")`,
                            backgroundRepeat: 'no-repeat',
                            backgroundPosition: 'right 14px center',
                            paddingRight: '36px',
                          }}
                        >
                          <option value="" className="bg-slate-900">Select Year</option>
                          {[1, 2, 3, 4, 5].map(y => (
                            <option key={y} value={y} className="bg-slate-900">
                              {y === 5 ? 'PG / 5th Year' : `Year ${y}`}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </>
                )}
              </div>

              <div className="flex justify-end pt-2">
                <button type="submit" disabled={saving} className={btnPrimary}>
                  {saving && (
                    <span className="w-3.5 h-3.5 rounded-full border-2 border-slate-900/30 border-t-slate-900 animate-spin flex-shrink-0" />
                  )}
                  {saving ? 'Saving…' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* ── Change Password tab ───────────────────────────────────────── */}
        {activeTab === 'security' && (
          <div className={`${glassSubtle} rounded-2xl p-7`}>
            <form onSubmit={handlePwSave} className="space-y-5">

              <div>
                <FieldLabel htmlFor="pw-current">Current Password</FieldLabel>
                <input
                  id="pw-current"
                  type="password"
                  value={pwForm.currentPassword}
                  onChange={setPw('currentPassword')}
                  placeholder="Enter current password"
                  required
                  className={inputCls}
                />
              </div>

              <div className="h-px bg-white/6" />

              <div>
                <FieldLabel htmlFor="pw-new">New Password</FieldLabel>
                <input
                  id="pw-new"
                  type="password"
                  value={pwForm.newPassword}
                  onChange={setPw('newPassword')}
                  placeholder="Min. 6 characters"
                  required
                  className={inputCls}
                />
              </div>

              <div>
                <FieldLabel htmlFor="pw-confirm">Confirm New Password</FieldLabel>
                <input
                  id="pw-confirm"
                  type="password"
                  value={pwForm.confirmPassword}
                  onChange={setPw('confirmPassword')}
                  placeholder="Repeat new password"
                  required
                  className={inputCls}
                />
                {/* Live match hint */}
                {pwForm.confirmPassword && (
                  <p className={`text-[10px] mt-1.5 ${
                    pwForm.newPassword === pwForm.confirmPassword
                      ? 'text-[#64ffda]/70'
                      : 'text-red-400/70'
                  }`}>
                    {pwForm.newPassword === pwForm.confirmPassword ? 'Passwords match' : 'Passwords do not match'}
                  </p>
                )}
              </div>

              <div className="flex justify-end pt-2">
                <button type="submit" disabled={saving} className={btnPrimary}>
                  {saving && (
                    <span className="w-3.5 h-3.5 rounded-full border-2 border-slate-900/30 border-t-slate-900 animate-spin flex-shrink-0" />
                  )}
                  {saving ? 'Updating…' : 'Change Password'}
                </button>
              </div>
            </form>
          </div>
        )}

      </div>
    </div>
  );
};

export default Profile;