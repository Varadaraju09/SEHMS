import axios from 'axios';
import { mockAuth, mockDelay, MOCK_COLLEGES, MOCK_EVENTS, MOCK_USERS, MOCK_REGISTRATIONS } from './mockData';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Check if we're in mock mode (backend not available)
const ENABLE_MOCK_API = process.env.REACT_APP_MOCK_API === 'true' || true; // Default to true for now

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
});

// Request interceptor - attach token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor - handle auth errors & fallback to mock
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    // If backend is down and mock is enabled, return mock response
    if (ENABLE_MOCK_API && error.message === 'Network Error') {
      return Promise.reject(error);
    }
    
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      if (!window.location.pathname.includes('/login')) {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// ─── Auth ──────────────────────────────────────────────────────────────────
const authAPIMock = {
  register: async (data) => {
    await mockDelay();
    try {
      const user = mockAuth.validateRegister(data);
      const token = mockAuth.generateToken(user);
      return { data: { token, user } };
    } catch (error) {
      return Promise.reject({ response: { data: { message: error.message } } });
    }
  },
  login: async (data) => {
    await mockDelay();
    const user = mockAuth.validateLogin(data.email, data.password);
    if (!user) {
      return Promise.reject({ response: { data: { message: 'Invalid email or password' } } });
    }
    const token = mockAuth.generateToken(user);
    return { data: { token, user } };
  },
  getMe: async () => {
    await mockDelay();
    const token = localStorage.getItem('token');
    if (!token) return Promise.reject({ response: { status: 401 } });
    // Find user by token
    const userData = JSON.parse(atob(token));
    const user = MOCK_USERS.find(u => u.id === userData.userId);
    if (!user) return Promise.reject({ response: { status: 401 } });
    const { password: _, ...userWithoutPassword } = user;
    return { data: { user: userWithoutPassword } };
  },
  updateProfile: async (data) => {
    await mockDelay();
    const token = localStorage.getItem('token');
    if (!token) return Promise.reject({ response: { status: 401 } });
    const userData = JSON.parse(atob(token));
    const user = MOCK_USERS.find(u => u.id === userData.userId);
    if (!user) return Promise.reject({ response: { status: 401 } });
    Object.assign(user, data);
    const { password: _, ...userWithoutPassword } = user;
    return { data: { user: userWithoutPassword } };
  },
  changePassword: async (data) => {
    await mockDelay();
    const token = localStorage.getItem('token');
    if (!token) return Promise.reject({ response: { status: 401 } });
    const userData = JSON.parse(atob(token));
    const user = MOCK_USERS.find(u => u.id === userData.userId);
    if (!user) return Promise.reject({ response: { status: 401 } });
    if (user.password !== data.currentPassword) {
      return Promise.reject({ response: { data: { message: 'Current password is incorrect' } } });
    }
    user.password = data.newPassword;
    return { data: { message: 'Password changed successfully' } };
  },
};

export const authAPI = ENABLE_MOCK_API ? authAPIMock : {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getMe: () => api.get('/auth/me'),
  updateProfile: (data) => api.put('/auth/profile', data, { headers: { 'Content-Type': 'multipart/form-data' } }),
  changePassword: (data) => api.put('/auth/change-password', data),
};

// ─── Events ────────────────────────────────────────────────────────────────
const eventsAPIMock = {
  getAll: async (params) => {
    await mockDelay();
    return { data: { events: MOCK_EVENTS } };
  },
  getOne: async (id) => {
    await mockDelay();
    const event = MOCK_EVENTS.find(e => e.id === id);
    if (!event) return Promise.reject({ response: { status: 404 } });
    return { data: { event } };
  },
  getMyEvents: async () => {
    await mockDelay();
    const token = localStorage.getItem('token');
    if (!token) return Promise.reject({ response: { status: 401 } });
    const userData = JSON.parse(atob(token));
    const myEvents = MOCK_EVENTS.filter(e => e.created_by === userData.userId);
    return { data: { events: myEvents } };
  },
  create: async (data) => {
    await mockDelay();
    const newEvent = {
      id: String(MOCK_EVENTS.length + 1),
      ...data,
      registered: 0,
      status: 'published',
      created_by: JSON.parse(atob(localStorage.getItem('token'))).userId,
    };
    MOCK_EVENTS.push(newEvent);
    return { data: { event: newEvent } };
  },
  update: async (id, data) => {
    await mockDelay();
    const event = MOCK_EVENTS.find(e => e.id === id);
    if (!event) return Promise.reject({ response: { status: 404 } });
    Object.assign(event, data);
    return { data: { event } };
  },
  updateStatus: async (id, status) => {
    await mockDelay();
    const event = MOCK_EVENTS.find(e => e.id === id);
    if (!event) return Promise.reject({ response: { status: 404 } });
    event.status = status.status;
    return { data: { event } };
  },
  delete: async (id) => {
    await mockDelay();
    const idx = MOCK_EVENTS.findIndex(e => e.id === id);
    if (idx === -1) return Promise.reject({ response: { status: 404 } });
    MOCK_EVENTS.splice(idx, 1);
    return { data: { message: 'Event deleted' } };
  },
  getRegistrations: async (id) => {
    await mockDelay();
    const registrations = MOCK_REGISTRATIONS.filter(r => r.event_id === id);
    return { data: { registrations } };
  },
  createAnnouncement: async (id, data) => {
    await mockDelay();
    return { data: { message: 'Announcement created' } };
  },
};

export const eventsAPI = ENABLE_MOCK_API ? eventsAPIMock : {
  getAll: (params) => api.get('/events', { params }),
  getOne: (id) => api.get(`/events/${id}`),
  getMyEvents: () => api.get('/events/my'),
  create: (data) => api.post('/events', data, { headers: { 'Content-Type': 'multipart/form-data' } }),
  update: (id, data) => api.put(`/events/${id}`, data, { headers: { 'Content-Type': 'multipart/form-data' } }),
  updateStatus: (id, status) => api.patch(`/events/${id}/status`, { status }),
  delete: (id) => api.delete(`/events/${id}`),
  getRegistrations: (id) => api.get(`/events/${id}/registrations`),
  createAnnouncement: (id, data) => api.post(`/events/${id}/announce`, data),
};

// ─── Registrations ─────────────────────────────────────────────────────────
const registrationsAPIMock = {
  register: async (data) => {
    await mockDelay();
    const newReg = {
      id: String(MOCK_REGISTRATIONS.length + 1),
      ...data,
      registration_status: 'confirmed',
      check_in_status: false,
      registered_at: new Date().toISOString(),
    };
    MOCK_REGISTRATIONS.push(newReg);
    return { data: { registration: newReg } };
  },
  getMyRegistrations: async () => {
    await mockDelay();
    const token = localStorage.getItem('token');
    if (!token) return Promise.reject({ response: { status: 401 } });
    const userData = JSON.parse(atob(token));
    const myRegs = MOCK_REGISTRATIONS.filter(r => r.user_id === userData.userId);
    return { data: { registrations: myRegs } };
  },
  cancel: async (id) => {
    await mockDelay();
    const reg = MOCK_REGISTRATIONS.find(r => r.id === id);
    if (!reg) return Promise.reject({ response: { status: 404 } });
    reg.registration_status = 'cancelled';
    return { data: { message: 'Registration cancelled' } };
  },
  checkIn: async (id) => {
    await mockDelay();
    const reg = MOCK_REGISTRATIONS.find(r => r.id === id);
    if (!reg) return Promise.reject({ response: { status: 404 } });
    reg.check_in_status = true;
    return { data: { message: 'Check-in successful' } };
  },
};

export const registrationsAPI = ENABLE_MOCK_API ? registrationsAPIMock : {
  register: (data) => api.post('/registrations', data),
  getMyRegistrations: () => api.get('/registrations/my'),
  cancel: (id) => api.delete(`/registrations/${id}`),
  checkIn: (id) => api.patch(`/registrations/${id}/checkin`),
};

// ─── Colleges ──────────────────────────────────────────────────────────────
const collegesAPIMock = {
  getAll: async () => {
    await mockDelay();
    return { data: { colleges: MOCK_COLLEGES } };
  },
  create: async (data) => {
    await mockDelay();
    const college = { id: String(MOCK_COLLEGES.length + 1), ...data };
    MOCK_COLLEGES.push(college);
    return { data: { college } };
  },
  update: async (id, data) => {
    await mockDelay();
    const college = MOCK_COLLEGES.find(c => c.id === id);
    if (!college) return Promise.reject({ response: { status: 404 } });
    Object.assign(college, data);
    return { data: { college } };
  },
};

export const collegesAPI = ENABLE_MOCK_API ? collegesAPIMock : {
  getAll: () => api.get('/colleges'),
  create: (data) => api.post('/colleges', data),
  update: (id, data) => api.put(`/colleges/${id}`, data),
};

// ─── Admin ─────────────────────────────────────────────────────────────────
const adminAPIMock = {
  getDashboard: async () => {
    await mockDelay();
    return {
      data: {
        stats: {
          totalUsers: MOCK_USERS.length,
          totalEvents: MOCK_EVENTS.length,
          totalRegistrations: MOCK_REGISTRATIONS.length,
          activeEvents: MOCK_EVENTS.filter(e => e.status === 'published').length,
        },
      },
    };
  },
  getUsers: async (params) => {
    await mockDelay();
    return { data: { users: MOCK_USERS } };
  },
  toggleUser: async (id) => {
    await mockDelay();
    return { data: { message: 'User toggled' } };
  },
  getNotifications: async () => {
    await mockDelay();
    return { data: { notifications: [] } };
  },
  markNotificationsRead: async () => {
    await mockDelay();
    return { data: { message: 'Notifications marked as read' } };
  },
  submitProject: async (data) => {
    await mockDelay();
    return { data: { submission: { id: '1', ...data, status: 'pending' } } };
  },
};

export const adminAPI = ENABLE_MOCK_API ? adminAPIMock : {
  getDashboard: () => api.get('/admin/dashboard'),
  getUsers: (params) => api.get('/admin/users', { params }),
  toggleUser: (id) => api.patch(`/admin/users/${id}/toggle`),
  getNotifications: () => api.get('/admin/notifications'),
  markNotificationsRead: () => api.patch('/admin/notifications/read'),
  submitProject: (data) => api.post('/admin/submissions', data),
};

export default api;
