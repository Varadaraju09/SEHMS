import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/shared/Navbar';
import Footer from './components/shared/Footer';
import ProtectedRoute from './components/auth/ProtectedRoute';
import './styles/global.css';

// Lazy load pages for code splitting
const Home = lazy(() => import('./pages/Home'));
const Events = lazy(() => import('./pages/Events'));
const EventDetail = lazy(() => import('./pages/EventDetail'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const AdminPanel = lazy(() => import('./pages/AdminPanel'));
const EventForm = lazy(() => import('./pages/EventForm'));
const MyRegistrations = lazy(() => import('./pages/MyRegistrations'));
const Profile = lazy(() => import('./pages/Profile'));
const EventRegistrations = lazy(() => import('./pages/EventRegistrations'));
const SubmitProject = lazy(() => import('./pages/SubmitProject'));
const CollegeManagement = lazy(() => import('./pages/CollegeManagement'));
const Submissions = lazy(() => import('./pages/Submissions'));

const PageLoader = () => (
  <div className="flex items-center justify-center h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-900">
    <div className="text-center">
      <div className="inline-block relative mb-6">
        <div className="w-16 h-16 border-4 border-purple-500/30 border-t-purple-400 rounded-full animate-spin shadow-glow" />
        <div className="absolute inset-0 w-16 h-16 border-4 border-transparent border-r-cyan-400 rounded-full animate-spin opacity-50" style={{ animationDirection: 'reverse', animationDuration: '2s' }} />
      </div>
      <p className="text-transparent bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text font-bold text-lg">Loading...</p>
    </div>
  </div>
);

const NotFound = () => (
  <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-900 gap-6 text-center px-4 relative overflow-hidden">
    {/* Background Orbs */}
    <div className="absolute top-20 right-20 w-72 h-72 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
    <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-gradient-to-r from-cyan-600 to-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>

    <div className="relative z-10">
      <div className="text-9xl mb-4 animate-float">🌌</div>
      <h1 className="font-display text-6xl font-black bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent mb-3">404</h1>
      <p className="text-xl text-purple-300 font-semibold mb-2">This page doesn't exist</p>
      <p className="text-sm text-cyan-400 mb-8">The page you're looking for has vanished into the cosmos</p>
      <a href="/" className="inline-block bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 hover:from-purple-500 hover:via-pink-500 hover:to-purple-500 text-white font-bold py-3 px-8 rounded-xl transition duration-300 shadow-glow hover:shadow-glow uppercase tracking-widest text-sm hover:scale-105">
        Return Home
      </a>
    </div>
  </div>
);

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="flex flex-col min-h-screen bg-white">
          <Navbar />
          <main className="flex-1">
            <Suspense fallback={<PageLoader />}>
              <Routes>
                {/* Public routes */}
                <Route path="/" element={<Home />} />
                <Route path="/events" element={<Events />} />
                <Route path="/events/:id" element={<EventDetail />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* Student routes */}
                <Route path="/my-registrations" element={
                  <ProtectedRoute roles={['student']}>
                    <MyRegistrations />
                  </ProtectedRoute>
                } />

                {/* Profile - all authenticated */}
                <Route path="/profile" element={
                  <ProtectedRoute>
                    <Profile />
                  </ProtectedRoute>
                } />

                {/* College admin + super admin */}
                <Route path="/dashboard" element={
                  <ProtectedRoute roles={['college_admin', 'super_admin']}>
                    <Dashboard />
                  </ProtectedRoute>
                } />
                <Route path="/events/create" element={
                  <ProtectedRoute roles={['college_admin', 'super_admin']}>
                    <EventForm />
                  </ProtectedRoute>
                } />
                <Route path="/events/:id/edit" element={
                  <ProtectedRoute roles={['college_admin', 'super_admin']}>
                    <EventForm />
                  </ProtectedRoute>
                } />
                <Route path="/events/:id/registrations" element={
                  <ProtectedRoute roles={['college_admin', 'super_admin']}>
                    <EventRegistrations />
                  </ProtectedRoute>
                } />
                <Route path="/events/:id/submit" element={
                  <ProtectedRoute roles={['student']}>
                    <SubmitProject />
                  </ProtectedRoute>
                } />

                {/* Super admin */}
                <Route path="/admin" element={
                  <ProtectedRoute roles={['super_admin']}>
                    <AdminPanel />
                  </ProtectedRoute>
                } />
                <Route path="/admin/colleges" element={
                  <ProtectedRoute roles={['super_admin']}>
                    <CollegeManagement />
                  </ProtectedRoute>
                } />
                <Route path="/events/:id/submissions" element={
                  <ProtectedRoute roles={['college_admin', 'super_admin']}>
                    <Submissions />
                  </ProtectedRoute>
                } />

                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
        </div>

        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#111827',
              color: '#f8fafc',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '10px',
              fontSize: '14px',
              fontFamily: 'Space Grotesk, sans-serif',
            },
            success: { iconTheme: { primary: '#10b981', secondary: '#111827' } },
            error: { iconTheme: { primary: '#ef4444', secondary: '#111827' } },
          }}
        />
      </AuthProvider>
    </Router>
  );
}

export default App;
