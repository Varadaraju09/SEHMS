// Mock data for frontend testing without backend
// This file contains all mock data and simulated API responses

// 🎓 Colleges database
export const MOCK_COLLEGES = [
  { id: '1', name: 'Indian Institute of Technology, Bombay' },
  { id: '2', name: 'Indian Institute of Technology, Delhi' },
  { id: '3', name: 'Indian Institute of Technology, Madras' },
  { id: '4', name: 'Indian Institute of Technology, Kanpur' },
  { id: '5', name: 'Indian Institute of Science, Bangalore' },
  { id: '6', name: 'BITS Pilani' },
  { id: '7', name: 'National Institute of Technology, Trichy' },
  { id: '8', name: 'Vellore Institute of Technology' },
  { id: '9', name: 'Delhi Technological University' },
  { id: '10', name: 'Manipal Institute of Technology' },
];

// 👥 Pre-registered users (for login testing)
export const MOCK_USERS = [
  {
    id: '1',
    name: 'Admin User',
    email: 'admin@smartevents.com',
    password: 'Admin@123',
    role: 'super_admin',
    college_id: '1',
    college_name: 'Indian Institute of Technology, Bombay',
    avatar: null,
  },
  {
    id: '2',
    name: 'MIT Admin',
    email: 'mitadmin@mit.edu',
    password: 'College@123',
    role: 'college_admin',
    college_id: '6',
    college_name: 'BITS Pilani',
    avatar: null,
  },
  {
    id: '3',
    name: 'John Student',
    email: 'john@student.edu',
    password: 'Student@123',
    role: 'student',
    college_id: '1',
    college_name: 'Indian Institute of Technology, Bombay',
    student_id: 'STU2024001',
    department: 'Computer Science',
    year_of_study: '3',
    avatar: null,
  },
];

// 📅 Mock events
export const MOCK_EVENTS = [
  {
    id: '1',
    title: 'Tech Conference 2024',
    description: 'A grand conference featuring industry experts and innovations in technology',
    start_date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    end_date: new Date(Date.now() + 7.25 * 24 * 60 * 60 * 1000).toISOString(),
    registration_deadline: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    venue: 'Main Auditorium',
    is_online: false,
    banner_url: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400',
    max_participants: 500,
    registered_count: 245,
    college_name: 'IIT Bombay',
    college_id: '1',
    event_type: 'tech_talk',
    registration_fee: 0,
    status: 'published',
    created_by: '1',
  },
  {
    id: '2',
    title: 'Hackathon 2024',
    description: '24-hour coding competition with prizes and mentorship from industry experts',
    start_date: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
    end_date: new Date(Date.now() + 14.5 * 24 * 60 * 60 * 1000).toISOString(),
    registration_deadline: new Date(Date.now() + 12 * 24 * 60 * 60 * 1000).toISOString(),
    venue: 'Tech Lab',
    is_online: false,
    banner_url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=400',
    max_participants: 200,
    registered_count: 89,
    college_name: 'IIT Delhi',
    college_id: '2',
    event_type: 'hackathon',
    registration_fee: 0,
    status: 'published',
    created_by: '2',
  },
  {
    id: '3',
    title: 'Workshop: Web Development',
    description: 'Learn modern web development with React and Node.js from industry experts',
    start_date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
    end_date: new Date(Date.now() + 3.25 * 24 * 60 * 60 * 1000).toISOString(),
    registration_deadline: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
    venue: 'Classroom A',
    is_online: false,
    banner_url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=400',
    max_participants: 100,
    registered_count: 67,
    college_name: 'BITS Pilani',
    college_id: '6',
    event_type: 'workshop',
    registration_fee: 0,
    status: 'published',
    created_by: '2',
  },
];

// 📝 Mock registrations
export const MOCK_REGISTRATIONS = [
  {
    id: '1',
    event_id: '1',
    user_id: '3',
    name: 'John Student',
    email: 'john@student.edu',
    student_id: 'STU2024001',
    registration_status: 'confirmed',
    check_in_status: true,
    registered_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '2',
    event_id: '1',
    user_id: '4',
    name: 'Jane Doe',
    email: 'jane@student.edu',
    student_id: 'STU2024002',
    registration_status: 'confirmed',
    check_in_status: false,
    registered_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

// 🔐 Mock authentication helper
export const mockAuth = {
  validateLogin: (email, password) => {
    const user = MOCK_USERS.find(u => u.email === email && u.password === password);
    if (!user) return null;
    const { password: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
  },

  validateRegister: (formData) => {
    // Check if user exists
    if (MOCK_USERS.find(u => u.email === formData.email)) {
      throw new Error('Email already registered');
    }
    
    // Create new user
    const newUser = {
      id: String(MOCK_USERS.length + 1),
      name: formData.name,
      email: formData.email,
      password: formData.password,
      role: formData.role || 'student',
      college_id: formData.college_id,
      college_name: MOCK_COLLEGES.find(c => c.id === formData.college_id)?.name,
      student_id: formData.student_id,
      department: formData.department,
      year_of_study: formData.year_of_study,
      phone: formData.phone,
      avatar: null,
    };
    
    MOCK_USERS.push(newUser);
    const { password: _, ...userWithoutPassword } = newUser;
    return userWithoutPassword;
  },

  generateToken: (user) => {
    // Simple mock token (base64 encoded user info)
    return btoa(JSON.stringify({ userId: user.id, email: user.email, timestamp: Date.now() }));
  },
};

// 🌐 Mock delay helper (simulates network latency)
export const mockDelay = (ms = 500) => new Promise(resolve => setTimeout(resolve, ms));
