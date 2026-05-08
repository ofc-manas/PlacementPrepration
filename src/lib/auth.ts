export interface User {
  id: string;
  name: string;
  email: string;
  college: string;
  branch: string;
  graduationYear: string;
  role: 'student' | 'admin';
}

const DEMO_USERS: User[] = [
  {
    id: 'demo-1',
    name: 'Alex Johnson',
    email: 'demo@placement.com',
    college: 'IIT Delhi',
    branch: 'Computer Science',
    graduationYear: '2025',
    role: 'student',
  },
  {
    id: 'admin-1',
    name: 'Admin User',
    email: 'admin@placement.com',
    college: 'NIT Trichy',
    branch: 'Information Technology',
    graduationYear: '2023',
    role: 'admin',
  },
];

export function login(email: string, password: string): User | null {
  if (email === 'demo@placement.com' && password === 'demo123') return DEMO_USERS[0];
  if (email === 'admin@placement.com' && password === 'admin123') return DEMO_USERS[1];
  return null;
}

export function register(data: {
  name: string;
  email: string;
  college: string;
  branch: string;
  graduationYear: string;
  role: 'student' | 'admin';
}): User {
  return {
    id: `user-${Date.now()}`,
    name: data.name,
    email: data.email,
    college: data.college,
    branch: data.branch,
    graduationYear: data.graduationYear,
    role: data.role,
  };
}

export function saveUser(user: User): void {
  localStorage.setItem('placement_user', JSON.stringify(user));
}

export function getUser(): User | null {
  const stored = localStorage.getItem('placement_user');
  if (!stored) return null;
  try { return JSON.parse(stored) as User; } catch { return null; }
}

export function logout(): void {
  localStorage.removeItem('placement_user');
}
