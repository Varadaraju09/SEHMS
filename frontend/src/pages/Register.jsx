import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { collegesAPI } from '../utils/api';

/*
  Google Fonts — add to index.html:
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
*/

/* ─── SVG Icons ──────────────────────────────────────────────────────────── */
const LogoMark = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0d1117" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
  </svg>
);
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
const IconStudent = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
    <path d="M6 12v5c3 3 9 3 12 0v-5"/>
  </svg>
);
const IconAdmin = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
    <polyline points="9 22 9 12 15 12 15 22"/>
  </svg>
);

/* ─── Fallback colleges (used if API fails) ──────────────────────────────── */
const FALLBACK_COLLEGES = [
  { id: '1',  name: 'Indian Institute of Technology, Bombay' },
  { id: '2',  name: 'Indian Institute of Technology, Delhi' },
  { id: '3',  name: 'Indian Institute of Technology, Madras' },
  { id: '4',  name: 'Indian Institute of Technology, Kanpur' },
  { id: '5',  name: 'Indian Institute of Science, Bangalore' },
  { id: '6',  name: 'BITS Pilani' },
  { id: '7',  name: 'National Institute of Technology, Trichy' },
  { id: '8',  name: 'Vellore Institute of Technology' },
  { id: '9',  name: 'Delhi Technological University' },
  { id: '10', name: 'Manipal Institute of Technology' },
  { id: '11', name: 'SRM Institute of Science and Technology' },
  { id: '12', name: 'Amity University, Noida' },
  { id: '13', name: 'Christ University, Bangalore' },
  { id: '14', name: 'Symbiosis Institute of Technology, Pune' },
  { id: '15', name: 'MIT World Peace University, Pune' },
];

/* ─── Shared input class ─────────────────────────────────────────────────── */
const inputCls =
  'w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white text-sm font-light placeholder:text-white/25 focus:outline-none focus:border-[#64ffda]/60 focus:shadow-[0_0_0_3px_rgba(100,255,218,0.12)] transition-all duration-200';

const selectCls =
  'w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white text-sm font-light focus:outline-none focus:border-[#64ffda]/60 focus:shadow-[0_0_0_3px_rgba(100,255,218,0.12)] transition-all duration-200 appearance-none cursor-pointer';

/* ─── Sub-components ─────────────────────────────────────────────────────── */
const SectionDivider = ({ label }) => (
  <div className="flex items-center gap-3 mb-5 mt-1">
    <span className="text-[9px] font-medium tracking-[0.2em] uppercase text-white/30 whitespace-nowrap">
      {label}
    </span>
    <div className="flex-1 h-px bg-gradient-to-r from-white/15 to-transparent" />
  </div>
);

const FieldLabel = ({ htmlFor, children, optional = false }) => (
  <label
    htmlFor={htmlFor}
    className="block text-[10px] font-medium tracking-[0.18em] uppercase mb-2"
    style={{ color: optional ? 'rgba(255,255,255,0.3)' : '#64ffda' }}
  >
    {children}
    {!optional && <span className="text-red-400 ml-0.5">*</span>}
    {optional && (
      <span className="normal-case tracking-normal text-white/20 ml-1 text-[9px]">(optional)</span>
    )}
  </label>
);

/* ─── Register Component ─────────────────────────────────────────────────── */
const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [colleges, setColleges] = useState(FALLBACK_COLLEGES);
  const [loading, setLoading] = useState(false);
  const [showPw, setShowPw] = useState(false);

  const [form, setForm] = useState({
    name: '', email: '', password: '', confirmPassword: '',
    role: 'student', college_id: '', student_id: '',
    department: '', year_of_study: '', phone: '',
  });

  useEffect(() => {
    collegesAPI.getAll()
      .then(r => {
        if (r.data.colleges?.length) setColleges(r.data.colleges);
      })
      .catch(() => {});
  }, []);

  const handleChange = (e) =>
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const setRole = (role) =>
    setForm(prev => ({ ...prev, role }));

  const validate = () => {
    if (!form.name || !form.email || !form.password) return 'Please fill all required fields';
    if (form.password.length < 6) return 'Password must be at least 6 characters';
    if (form.password !== form.confirmPassword) return 'Passwords do not match';
    if (!form.college_id) return 'Please select your college';
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const error = validate();
    if (error) return toast.error(error);
    setLoading(true);
    try {
      const { confirmPassword, ...submitData } = form;
      await register(submitData);
      toast.success('Registration successful! Welcome aboard.');
      navigate(form.role === 'student' ? '/events' : '/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const glass =
    'bg-white/10 border border-white/20 backdrop-blur-md shadow-[0_8px_32px_rgba(31,38,135,0.37),inset_0_4px_8px_rgba(255,255,255,0.08)]';

  return (
    <div className="min-h-screen flex items-center justify-center px-5 py-14 bg-slate-950 font-['Poppins',sans-serif] antialiased relative overflow-hidden">

      {/* Ambient background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -left-32 w-[520px] h-[520px] rounded-full bg-[#64ffda]/10 blur-[130px]" />
        <div className="absolute -bottom-32 -right-24 w-[440px] h-[440px] rounded-full bg-indigo-500/10 blur-[120px]" />
        <div className="absolute top-1/3 left-2/3 w-[300px] h-[300px] rounded-full bg-[#64ffda]/5 blur-[100px]" />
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
      <div className="relative z-10 w-full max-w-[620px] animate-[regCardIn_0.5s_cubic-bezier(0.22,1,0.36,1)_forwards]">

        {/* Brand */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-[#64ffda] flex items-center justify-center shadow-[0_0_18px_rgba(100,255,218,0.4)]">
            <LogoMark />
          </div>
          <span className="text-white text-xl font-semibold tracking-tight">SmartEvents</span>
        </div>

        {/* Glass card */}
        <div className={`${glass} rounded-2xl px-10 py-10 relative overflow-hidden`}>

          {/* Top teal accent line */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-px bg-gradient-to-r from-transparent via-[#64ffda]/60 to-transparent" />

          {/* Header */}
          <div className="mb-8">
            <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#64ffda] mb-2">
              New Account
            </p>
            <h1 className="text-2xl font-bold text-white tracking-tight leading-tight mb-1">
              Create your account
            </h1>
            <p className="text-sm text-white/50 font-light">
              Join your college's event ecosystem
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">

            {/* ── Role selector ─────────────────────────────────────── */}
            <div>
              <SectionDivider label="Account Type" />
              <div className="flex gap-2 p-1.5 rounded-xl bg-white/5 border border-white/10">
                {[
                  { value: 'student',       label: 'Student',       Icon: IconStudent },
                  { value: 'college_admin', label: 'College Admin', Icon: IconAdmin },
                ].map(({ value, label, Icon }) => {
                  const active = form.role === value;
                  return (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setRole(value)}
                      className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-xs font-medium tracking-wide transition-all duration-200 ${
                        active
                          ? 'bg-[#64ffda] text-slate-900 shadow-[0_0_14px_rgba(100,255,218,0.3)]'
                          : 'text-white/50 hover:text-white hover:bg-white/8'
                      }`}
                    >
                      <Icon />
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* ── Personal Information ───────────────────────────────── */}
            <div>
              <SectionDivider label="Personal Information" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <FieldLabel htmlFor="reg-name">Full Name</FieldLabel>
                  <input
                    id="reg-name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    required
                    className={inputCls}
                  />
                </div>
                <div>
                  <FieldLabel htmlFor="reg-email">Email Address</FieldLabel>
                  <input
                    id="reg-email"
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@college.edu"
                    required
                    className={inputCls}
                  />
                </div>
                <div>
                  <FieldLabel htmlFor="reg-college">College</FieldLabel>
                  <div className="relative">
                    <select
                      id="reg-college"
                      name="college_id"
                      value={form.college_id}
                      onChange={handleChange}
                      required
                      className={selectCls}
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2364ffda' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E")`,
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: 'right 14px center',
                        paddingRight: '36px',
                      }}
                    >
                      <option value="" className="bg-slate-900">Select your college</option>
                      {colleges.map(c => (
                        <option key={c.id} value={c.id} className="bg-slate-900">{c.name}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <FieldLabel htmlFor="reg-phone" optional>Phone</FieldLabel>
                  <input
                    id="reg-phone"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className={inputCls}
                  />
                </div>
              </div>
            </div>

            {/* ── Academic Details (student only) ───────────────────── */}
            {form.role === 'student' && (
              <div className="animate-[studentFieldsIn_0.3s_ease_forwards]">
                <SectionDivider label="Academic Details" />
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <FieldLabel htmlFor="reg-sid" optional>Student ID</FieldLabel>
                    <input
                      id="reg-sid"
                      name="student_id"
                      value={form.student_id}
                      onChange={handleChange}
                      placeholder="STU2024001"
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <FieldLabel htmlFor="reg-dept" optional>Department</FieldLabel>
                    <input
                      id="reg-dept"
                      name="department"
                      value={form.department}
                      onChange={handleChange}
                      placeholder="Computer Science"
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <FieldLabel htmlFor="reg-year" optional>Year of Study</FieldLabel>
                    <div className="relative">
                      <select
                        id="reg-year"
                        name="year_of_study"
                        value={form.year_of_study}
                        onChange={handleChange}
                        className={selectCls}
                        style={{
                          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2364ffda' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E")`,
                          backgroundRepeat: 'no-repeat',
                          backgroundPosition: 'right 14px center',
                          paddingRight: '36px',
                        }}
                      >
                        <option value="" className="bg-slate-900">Select year</option>
                        {[1, 2, 3, 4, 5].map(y => (
                          <option key={y} value={y} className="bg-slate-900">
                            {y === 5 ? 'PG / 5th Year' : `Year ${y}`}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ── Security ──────────────────────────────────────────── */}
            <div>
              <SectionDivider label="Security" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <FieldLabel htmlFor="reg-pw">Password</FieldLabel>
                  <div className="relative">
                    <input
                      id="reg-pw"
                      type={showPw ? 'text' : 'password'}
                      name="password"
                      value={form.password}
                      onChange={handleChange}
                      placeholder="Min. 6 characters"
                      required
                      className={`${inputCls} pr-11`}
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
                <div>
                  <FieldLabel htmlFor="reg-cpw">Confirm Password</FieldLabel>
                  <input
                    id="reg-cpw"
                    type="password"
                    name="confirmPassword"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    placeholder="Re-enter password"
                    required
                    className={inputCls}
                  />
                </div>
              </div>
            </div>

            {/* ── Submit ────────────────────────────────────────────── */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#64ffda] text-slate-900 text-xs font-semibold tracking-widest uppercase transition-all duration-200 hover:bg-[#4de8c4] hover:shadow-[0_0_20px_rgba(100,255,218,0.4)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none"
            >
              {loading && (
                <span className="w-3.5 h-3.5 rounded-full border-2 border-slate-900/30 border-t-slate-900 animate-spin flex-shrink-0" />
              )}
              {loading ? 'Creating Account…' : 'Create Account'}
            </button>

          </form>

          {/* Footer */}
          <p className="mt-7 text-center text-sm text-white/40 font-light">
            Already have an account?{' '}
            <Link
              to="/login"
              className="text-[#64ffda] font-medium hover:text-[#4de8c4] transition-colors duration-150"
            >
              Sign in
            </Link>
          </p>

        </div>
      </div>

      {/* Keyframes */}
      <style>{`
        @keyframes regCardIn {
          from { opacity: 0; transform: translateY(28px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes studentFieldsIn {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default Register;