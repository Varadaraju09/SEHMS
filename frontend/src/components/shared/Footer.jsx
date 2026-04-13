import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => (
  <footer className="border-t border-purple-500/30 bg-gradient-to-b from-slate-900 to-slate-950 py-12 mt-auto">
    <div className="container">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
        {/* Branding */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-pink-500 rounded flex items-center justify-center text-lg shadow-glow">⚡</div>
            <span className="font-display font-black text-lg bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">SmartEvents</span>
          </div>
          <p className="text-sm text-purple-300 leading-relaxed max-w-sm">
            The ultimate platform for college event management. Connect students with opportunities.
          </p>
        </div>

        {/* Platform */}
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-cyan-400 mb-3">Platform</div>
          <div className="flex flex-col gap-2">
            {[['Events', '/events'], ['Register', '/register'], ['Login', '/login']].map(([label, path]) => (
              <Link key={path} to={path} className="text-sm text-purple-300 hover:text-pink-400 transition-colors">
                {label}
              </Link>
            ))}
          </div>
        </div>

        {/* Event Types */}
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-cyan-400 mb-3">Event Types</div>
          <div className="flex flex-col gap-2">
            {['Hackathons', 'Workshops', 'Seminars', 'Cultural', 'Sports'].map(t => (
              <span key={t} className="text-sm text-purple-300">{t}</span>
            ))}
          </div>
        </div>

        {/* Tech Stack */}
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-cyan-400 mb-3">Tech Stack</div>
          <div className="flex flex-col gap-2">
            {['React.js', 'Node.js', 'Express', 'MySQL', 'JWT Auth'].map(t => (
              <span key={t} className="text-sm text-purple-300">{t}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-purple-500/30 pt-5 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-purple-400">
        <span>© 2025 SmartEvents. Built with MERN Stack + MySQL.</span>
        <span>Made for colleges, by developers 🚀</span>
      </div>
    </div>
  </footer>
);

export default Footer;
