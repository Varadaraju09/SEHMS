import React, { useEffect, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

/* ─── Loading Screen ─────────────────────────────────────────────────── */
const LoadingScreen = () => (
  <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] gap-5">
    <div className="w-11 h-11 rounded-full border-2 border-teal-400/20 border-t-teal-400 animate-spin" />
    <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-white/40 animate-pulse">
      Verifying access
    </span>
  </div>
);

/* ─── Access Denied Screen ───────────────────────────────────────────── */
const AccessDenied = () => {
  const [hovered, setHovered] = useState(false);

  return (
    <div className="relative flex items-center justify-center min-h-screen bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] px-6 py-10 overflow-hidden">

      {/* Ambient orbs */}
      <div className="absolute top-[-100px] right-[-100px] w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle,rgba(100,255,218,0.06)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute bottom-[-80px] left-[-80px] w-[400px] h-[400px] rounded-full bg-[radial-gradient(circle,rgba(100,255,218,0.04)_0%,transparent_70%)] pointer-events-none" />

      {/* Card */}
      <div className="relative z-10 w-full max-w-sm text-center bg-white/[0.08] border border-white/[0.15] rounded-2xl backdrop-blur-xl shadow-[0_8px_32px_rgba(31,38,135,0.4),inset_0_1px_0_rgba(255,255,255,0.08)] px-10 py-14 animate-[cardIn_0.5s_cubic-bezier(0.22,1,0.36,1)_forwards]">

        {/* Lock icon */}
        <div className="w-16 h-16 rounded-2xl bg-white/[0.08] border border-teal-400/20 flex items-center justify-center mx-auto mb-7 shadow-[0_0_20px_rgba(100,255,218,0.1)]">
          <svg
            className="w-7 h-7 text-teal-300"
            viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="1.6"
            strokeLinecap="round" strokeLinejoin="round"
          >
            <rect x="3" y="11" width="18" height="11" rx="3" ry="3" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
        </div>

        {/* Eyebrow */}
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-teal-300/70 mb-2.5">
          Restricted Area
        </p>

        {/* Heading */}
        <h2 className="text-[28px] font-black text-white leading-tight mb-3">
          Access Denied
        </h2>

        {/* Glowing divider */}
        <div className="w-8 h-0.5 rounded-full bg-teal-300 mx-auto mb-5 shadow-[0_0_10px_rgba(100,255,218,0.7)]" />

        {/* Description */}
        <p className="text-sm text-white/50 leading-relaxed mb-8">
          You do not have the required permissions to view this page.
          Please contact your administrator if you believe this is an error.
        </p>

        {/* CTA button */}
        <a
          href="/"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-medium
            bg-gradient-to-br from-teal-400/25 to-teal-400/10
            border border-teal-400/50 text-teal-300 transition-all duration-200
            ${hovered
              ? 'from-teal-400/35 shadow-[0_0_20px_rgba(100,255,218,0.3)] -translate-y-px'
              : 'shadow-none translate-y-0'
            }`}
        >
          <svg
            className="w-3.5 h-3.5"
            viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2"
            strokeLinecap="round" strokeLinejoin="round"
          >
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            <polyline points="9 22 9 12 15 12 15 22" />
          </svg>
          Return Home
        </a>
      </div>

      {/* Keyframe for card entrance */}
      <style>{`
        @keyframes cardIn {
          from { opacity: 0; transform: translateY(24px) scale(0.98); }
          to   { opacity: 1; transform: translateY(0)    scale(1);    }
        }
      `}</style>
    </div>
  );
};

/* ─── ProtectedRoute ─────────────────────────────────────────────────── */
const ProtectedRoute = ({ children, roles }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <LoadingScreen />;

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (roles && !roles.includes(user.role)) {
    return <AccessDenied />;
  }

  return children;
};

export default ProtectedRoute;