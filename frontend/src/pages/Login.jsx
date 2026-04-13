import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

/*
  Google Fonts — add to index.html:
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
*/

/* ─── SVG Icons ──────────────────────────────────────────────────────────── */
const EyeOpen = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>
);
const EyeOff = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
    <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
    <line x1="1" y1="1" x2="23" y2="23"/>
  </svg>
);
const LogoMark = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0d1117" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
  </svg>
);

/* ─── Demo accounts ──────────────────────────────────────────────────────── */
const DEMO_ACCOUNTS = [
  {
    role: 'Super Admin',
    email: 'admin@smartevents.com',
    password: 'Admin@123',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="4"/><path d="M12 14c-5 0-8 2-8 4v1h16v-1c0-2-3-4-8-4z"/>
        <path d="M17 3l1.5 3 3 .5-2.2 2.1.5 3L17 10.5 14.2 12l.5-3L12.5 6.5l3-.5z"/>
      </svg>
    ),
    badge: 'Admin',
  },
  {
    role: 'College Admin',
    email: 'mitadmin@mit.edu',
    password: 'College@123',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
        <polyline points="9 22 9 12 15 12 15 22"/>
      </svg>
    ),
    badge: 'College',
  },
  {
    role: 'Student',
    email: 'rahul@student.mit.edu',
    password: 'Student@123',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
        <path d="M6 12v5c3 3 9 3 12 0v-5"/>
      </svg>
    ),
    badge: 'Student',
  },
];

/* ─── Component ──────────────────────────────────────────────────────────── */
const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [showPw, setShowPw] = useState(false);

  const handleChange = (e) =>
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) return toast.error('Please fill all fields');
    setLoading(true);
    try {
      const data = await login(form.email, form.password);
      toast.success(`Welcome back, ${data.user.name.split(' ')[0]}`);
      const role = data.user.role;
      if (role === 'super_admin') navigate('/admin');
      else if (role === 'college_admin') navigate('/dashboard');
      else navigate(from === '/' ? '/events' : from);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = (email, password) => setForm({ email, password });

  /* Shared class fragments */
  const glass =
    'bg-white/10 border border-white/20 backdrop-blur-md shadow-[0_8px_32px_rgba(31,38,135,0.37),inset_0_4px_8px_rgba(255,255,255,0.08)]';

  return (
    <div className="min-h-screen flex items-center justify-center px-5 py-12 bg-slate-950 font-['Poppins',sans-serif] antialiased relative overflow-hidden">

      {/* Ambient background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -left-32 w-[520px] h-[520px] rounded-full bg-[#64ffda]/10 blur-[130px]" />
        <div className="absolute -bottom-32 -right-24 w-[440px] h-[440px] rounded-full bg-indigo-500/10 blur-[120px]" />
        <div className="absolute top-1/2 left-2/3 w-[300px] h-[300px] rounded-full bg-[#64ffda]/5 blur-[100px]" />
        {/* Grid */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
      </div>

      {/* Card wrapper */}
      <div className="relative z-10 w-full max-w-[420px] animate-[loginCardIn_0.5s_cubic-bezier(0.22,1,0.36,1)_forwards]">

        {/* Brand */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-[#64ffda] flex items-center justify-center shadow-[0_0_18px_rgba(100,255,218,0.4)]">
            <LogoMark />
          </div>
          <span className="text-white text-xl font-semibold tracking-tight">SmartEvents</span>
        </div>

        {/* Glass card */}
        <div className={`${glass} rounded-2xl p-10 relative overflow-hidden`}>

          {/* Top teal accent line */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-px bg-gradient-to-r from-transparent via-[#64ffda]/60 to-transparent" />

          {/* Header */}
          <div className="mb-8">
            <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#64ffda] mb-2">
              Account Access
            </p>
            <h1 className="text-2xl font-bold text-white tracking-tight leading-tight mb-1">
              Welcome back
            </h1>
            <p className="text-sm text-white/50 font-light">
              Sign in to continue to your dashboard
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Email */}
            <div>
              <label
                htmlFor="login-email"
                className="block text-[10px] font-medium tracking-[0.18em] uppercase text-[#64ffda] mb-2"
              >
                Email Address
              </label>
              <input
                id="login-email"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@college.edu"
                autoComplete="email"
                required
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white text-sm font-light placeholder:text-white/25 focus:outline-none focus:border-[#64ffda]/60 focus:shadow-[0_0_0_3px_rgba(100,255,218,0.12)] transition-all duration-200"
              />
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="login-password"
                className="block text-[10px] font-medium tracking-[0.18em] uppercase text-[#64ffda] mb-2"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="login-password"
                  type={showPw ? 'text' : 'password'}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                  className="w-full px-4 py-3 pr-11 rounded-xl bg-white/5 border border-white/15 text-white text-sm font-light placeholder:text-white/25 focus:outline-none focus:border-[#64ffda]/60 focus:shadow-[0_0_0_3px_rgba(100,255,218,0.12)] transition-all duration-200"
                />
                <button
                  type="button"
                  onClick={() => setShowPw(v => !v)}
                  aria-label={showPw ? 'Hide password' : 'Show password'}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/70 transition-colors duration-150"
                >
                  {showPw ? <EyeOff /> : <EyeOpen />}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#64ffda] text-slate-900 text-xs font-semibold tracking-widest uppercase transition-all duration-200 hover:bg-[#4de8c4] hover:shadow-[0_0_20px_rgba(100,255,218,0.4)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none"
            >
              {loading && (
                <span className="w-3.5 h-3.5 rounded-full border-2 border-slate-900/30 border-t-slate-900 animate-spin flex-shrink-0" />
              )}
              {loading ? 'Signing in…' : 'Sign In'}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-7">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
            <span className="text-[9px] font-medium tracking-[0.2em] uppercase text-white/30">
              Demo Credentials
            </span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
          </div>

          {/* Demo buttons */}
          <div className="flex flex-col gap-2.5 mb-8">
            {DEMO_ACCOUNTS.map(({ role, email, password, icon, badge }) => (
              <button
                key={role}
                type="button"
                onClick={() => fillDemo(email, password)}
                className="flex items-center gap-3.5 w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-[#64ffda]/25 transition-all duration-200 text-left group"
              >
                {/* Icon wrap */}
                <div className="w-9 h-9 rounded-lg flex items-center justify-center bg-white/10 text-white/60 group-hover:text-[#64ffda] group-hover:bg-[#64ffda]/10 transition-colors duration-200 flex-shrink-0">
                  {icon}
                </div>

                {/* Labels */}
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-medium text-white/90 leading-none mb-1">{role}</div>
                  <div className="text-[11px] text-white/40 font-light truncate">{email}</div>
                </div>

                {/* Badge */}
                <span className="flex-shrink-0 text-[9px] font-medium tracking-widest uppercase px-2.5 py-1 rounded-full border border-[#64ffda]/20 text-[#64ffda]/70 group-hover:border-[#64ffda]/50 group-hover:text-[#64ffda] transition-colors duration-200">
                  Fill
                </span>
              </button>
            ))}
          </div>

          {/* Footer */}
          <p className="text-center text-sm text-white/40 font-light">
            Don't have an account?{' '}
            <Link
              to="/register"
              className="text-[#64ffda] font-medium hover:text-[#4de8c4] transition-colors duration-150"
            >
              Sign up
            </Link>
          </p>

        </div>
      </div>

      {/* Keyframes */}
      <style>{`
        @keyframes loginCardIn {
          from { opacity: 0; transform: translateY(28px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </div>
  );
};

export default Login;