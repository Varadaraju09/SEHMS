import { format, formatDistanceToNow, isPast, isFuture, parseISO } from 'date-fns';

export const formatDate = (date, fmt = 'MMM dd, yyyy') => {
  if (!date) return 'N/A';
  try { return format(parseISO(date), fmt); }
  catch { return 'Invalid Date'; }
};

export const formatDateTime = (date) => formatDate(date, 'MMM dd, yyyy • hh:mm a');
export const formatRelative = (date) => {
  if (!date) return '';
  try { return formatDistanceToNow(parseISO(date), { addSuffix: true }); }
  catch { return ''; }
};

export const isEventUpcoming = (startDate) => isFuture(parseISO(startDate));
export const isEventPast = (endDate) => isPast(parseISO(endDate));
export const isRegistrationOpen = (deadline) => !deadline || isFuture(parseISO(deadline));

export const getEventStatusColor = (status) => {
  const map = {
    approved: '#10b981', pending: '#f59e0b', rejected: '#ef4444',
    draft: '#94a3b8', cancelled: '#f87171', completed: '#6366f1'
  };
  return map[status] || '#94a3b8';
};

export const EVENT_TYPE_LABELS = {
  hackathon: '🚀 Hackathon', workshop: '🔧 Workshop', seminar: '🎤 Seminar',
  cultural: '🎨 Cultural', sports: '⚽ Sports', tech_talk: '💡 Tech Talk',
  competition: '🏆 Competition', other: '📌 Other'
};

export const getEventTypeLabel = (type) => EVENT_TYPE_LABELS[type] || type;

export const truncate = (str, n = 120) => str?.length > n ? str.substring(0, n) + '...' : str;

export const formatCurrency = (amount) => {
  if (!amount || amount == 0) return 'Free';
  return `₹${parseFloat(amount).toLocaleString('en-IN')}`;
};

export const getInitials = (name) => {
  if (!name) return '?';
  return name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
};

export const AVATAR_COLORS = [
  '#6366f1', '#8b5cf6', '#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#ec4899'
];
export const getAvatarColor = (name) => {
  if (!name) return AVATAR_COLORS[0];
  const i = name.charCodeAt(0) % AVATAR_COLORS.length;
  return AVATAR_COLORS[i];
};

export const buildImageUrl = (path) => {
  if (!path) return null;
  if (path.startsWith('http')) return path;
  return `${process.env.REACT_APP_API_URL?.replace('/api', '') || 'http://localhost:5000'}${path}`;
};
