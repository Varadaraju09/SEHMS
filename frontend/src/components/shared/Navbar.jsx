import React, { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getInitials, getAvatarColor } from '../../utils/helpers';
import NotificationBell from './NotificationBell';

const Navbar = () => {
  const { user, logout, isAdmin, canManageEvents } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const dropRef = useRef(null);

  useEffect(() => {
    const handler = (e) => { if (dropRef.current && !dropRef.current.contains(e.target)) setDropOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleLogout = () => { logout(); navigate('/'); setMenuOpen(false); };

  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-slate-950 via-purple-900 to-slate-950 border-b border-purple-500/30 backdrop-blur-xl shadow-glow">
      <div className="container h-16 flex items-center justify-between gap-8">
        <Link to="/" className="flex items-center gap-2.5 flex-shrink-0 group">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-600 via-pink-500 to-cyan-500 rounded-lg flex items-center justify-center text-xl font-bold shadow-glow group-hover:shadow-glow group-hover:scale-110 transition-all">⚡</div>
          <span className="font-display text-2xl font-black bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">Smart<span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-cyan-400">Events</span></span>
        </Link>

        <div className={`${menuOpen ? 'flex' : 'hidden'} md:flex gap-1 flex-1`}>
          <NavLink to="/events" className={({ isActive }) => `${isActive ? 'text-cyan-400 bg-cyan-500/10 border-cyan-400/50' : 'text-purple-300 hover:text-cyan-300 hover:bg-purple-500/10'} px-3.5 py-1.5 rounded-lg text-sm font-bold transition-all border border-transparent`} onClick={() => setMenuOpen(false)}>
            Explore
          </NavLink>
          {canManageEvents && (
            <NavLink to="/dashboard" className={({ isActive }) => `${isActive ? 'text-pink-400 bg-pink-500/10 border-pink-400/50' : 'text-purple-300 hover:text-pink-400 hover:bg-purple-500/10'} px-3.5 py-1.5 rounded-lg text-sm font-bold transition-all border border-transparent`} onClick={() => setMenuOpen(false)}>
              Dashboard
            </NavLink>
          )}
          {isAdmin && (
            <NavLink to="/admin" className={({ isActive }) => `${isActive ? 'text-orange-400 bg-orange-500/10 border-orange-400/50' : 'text-purple-300 hover:text-orange-400 hover:bg-purple-500/10'} px-3.5 py-1.5 rounded-lg text-sm font-bold transition-all border border-transparent`} onClick={() => setMenuOpen(false)}>
              Admin
            </NavLink>
          )}
          {user?.role === 'student' && (
            <NavLink to="/my-registrations" className={({ isActive }) => `${isActive ? 'text-lime-400 bg-lime-500/10 border-lime-400/50' : 'text-purple-300 hover:text-lime-400 hover:bg-purple-500/10'} px-3.5 py-1.5 rounded-lg text-sm font-bold transition-all border border-transparent`} onClick={() => setMenuOpen(false)}>
              My Events
            </NavLink>
          )}
        </div>

        <div className="flex items-center gap-3 flex-shrink-0">
          {user ? (
            <>
              <NotificationBell />
              <div className="relative" ref={dropRef}>
              <button className="flex items-center gap-2 bg-purple-600/20 border border-purple-400/50 rounded-full px-3 py-1.5 text-white text-sm font-bold hover:bg-purple-500/30 hover:border-purple-400 transition-all shadow-glow" onClick={() => setDropOpen(!dropOpen)}>
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white border-2 border-purple-400" style={{ background: getAvatarColor(user.name) }}>
                  {getInitials(user.name)}
                </div>
                <span className="hidden sm:block text-cyan-300">{user.name.split(' ')[0]}</span>
                <span className={`transition-transform text-pink-400 ${dropOpen ? 'rotate-180' : ''}`}>▾</span>
              </button>
              {dropOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-gradient-to-b from-slate-800 to-slate-900 border border-purple-500/50 rounded-xl shadow-2xl shadow-purple-500/50 py-2 z-50 backdrop-blur">
                  <div className="px-4 py-3 flex gap-3 border-b border-purple-500/30">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0 border-2 border-pink-400" style={{ background: getAvatarColor(user.name) }}>
                      {getInitials(user.name)}
                    </div>
                    <div className="min-w-0">
                      <div className="text-white font-bold text-sm truncate">{user.name}</div>
                      <div className="text-cyan-300 text-xs capitalize font-semibold">{user.role.replace('_', ' ')}</div>
                    </div>
                  </div>
                  <Link to="/profile" className="block px-4 py-2.5 text-purple-300 hover:text-cyan-300 hover:bg-purple-500/20 transition-all text-sm font-semibold border-l-4 border-transparent hover:border-cyan-400" onClick={() => setDropOpen(false)}>
                    👤 Profile
                  </Link>
                  {user.role === 'student' && (
                    <Link to="/my-registrations" className="block px-4 py-2.5 text-purple-300 hover:text-pink-300 hover:bg-purple-500/20 transition-all text-sm font-semibold border-l-4 border-transparent hover:border-pink-400" onClick={() => setDropOpen(false)}>
                      📋 My Registrations
                    </Link>
                  )}
                  {canManageEvents && (
                    <Link to="/dashboard" className="block px-4 py-2.5 text-purple-300 hover:text-orange-300 hover:bg-purple-500/20 transition-all text-sm font-semibold border-l-4 border-transparent hover:border-orange-400" onClick={() => setDropOpen(false)}>
                      📊 Dashboard
                    </Link>
                  )}
                  <div className="border-t border-purple-500/30 my-2" />
                  <button className="w-full text-left px-4 py-2.5 text-red-400 hover:bg-red-500/20 hover:text-red-300 transition-all text-sm font-semibold border-l-4 border-transparent hover:border-red-400" onClick={handleLogout}>
                    🚪 Logout
                  </button>
                </div>
              )}
            </div>
            </>
          ) : (
            <div className="hidden sm:flex items-center gap-2">
              <Link to="/login" className="btn btn-secondary btn-sm">Login</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Register</Link>
            </div>
          )}
          <button className="md:hidden flex flex-col gap-1.5 p-2 text-purple-300 hover:text-cyan-300" onClick={() => setMenuOpen(!menuOpen)}>
            <span className={`w-5 h-0.5 bg-gradient-to-r from-purple-400 to-cyan-400 transition-transform ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`w-5 h-0.5 bg-gradient-to-r from-pink-400 to-purple-400 transition-opacity ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`w-5 h-0.5 bg-gradient-to-r from-cyan-400 to-pink-400 transition-transform ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
