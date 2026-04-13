import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { adminAPI } from '../../utils/api';
import { formatRelative } from '../../utils/helpers';

const NotificationBell = () => {
  const [notifications, setNotifications] = useState([]);
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const navigate = useNavigate();

  const unread = notifications.filter(n => !n.is_read).length;

  useEffect(() => {
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 60000); // poll every 60s
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const fetchNotifications = async () => {
    try {
      const { data } = await adminAPI.getNotifications();
      setNotifications(data.notifications || []);
    } catch {}
  };

  const handleOpen = async () => {
    setOpen(!open);
    if (!open && unread > 0) {
      try {
        await adminAPI.markNotificationsRead();
        setNotifications(prev => prev.map(n => ({ ...n, is_read: true })));
      } catch {}
    }
  };

  const handleNotifClick = (notif) => {
    setOpen(false);
    if (notif.type === 'event' || notif.type === 'registration' || notif.type === 'announcement') {
      navigate(`/events/${notif.reference_id}`);
    }
  };

  const typeIcon = (type) => {
    const icons = { event: '📋', registration: '✅', announcement: '📢', system: '⚙️' };
    return icons[type] || '🔔';
  };

  return (
    <div className="relative" ref={ref}>
      <button className="text-cyan-400 text-2xl hover:text-pink-400 hover:scale-110 transition-all relative p-2 font-bold" onClick={handleOpen} title="Notifications">
        🔔
        {unread > 0 && (
          <span className="absolute top-0 right-0 bg-gradient-to-r from-red-600 to-pink-500 text-white text-xs font-black w-5 h-5 rounded-full flex items-center justify-center shadow-glow animate-pulse">
            {unread > 9 ? '9+' : unread}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-80 bg-gradient-to-b from-slate-800 to-slate-900 border border-purple-500/50 rounded-xl shadow-2xl shadow-purple-500/50 z-50 max-h-96 flex flex-col backdrop-blur">
          <div className="border-b border-purple-500/30 px-4 py-3 flex justify-between items-center flex-shrink-0">
            <span className="font-bold text-cyan-400 text-lg">🔔 Notifications</span>
            {unread > 0 && <span className="text-xs text-pink-400 font-bold">{unread} unread</span>}
          </div>

          {notifications.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center py-8">
              <span className="text-4xl mb-2 animate-float">🔔</span>
              <p className="text-purple-300 text-sm font-semibold">No notifications yet</p>
            </div>
          ) : (
            <div className="overflow-y-auto flex-1">
              {notifications.map(n => (
                <button
                  key={n.id}
                  className={`w-full text-left px-4 py-3 border-b border-purple-500/20 hover:bg-purple-500/20 transition-all flex items-start gap-3 ${!n.is_read ? 'bg-cyan-500/10 border-l-4 border-l-cyan-500' : ''}`}
                  onClick={() => handleNotifClick(n)}
                >
                  <span className="text-xl flex-shrink-0">{typeIcon(n.type)}</span>
                  <div className="flex-1 min-w-0">
                    <div className="font-bold text-cyan-300 text-sm truncate">{n.title}</div>
                    <div className="text-purple-300 text-xs line-clamp-2 mt-0.5">{n.message}</div>
                    <div className="text-purple-500 text-xs mt-1">{formatRelative(n.created_at)}</div>
                  </div>
                  {!n.is_read && <span className="w-2.5 h-2.5 bg-gradient-to-r from-pink-500 to-cyan-500 rounded-full flex-shrink-0 mt-2 shadow-glow animate-pulse" />}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default NotificationBell;
