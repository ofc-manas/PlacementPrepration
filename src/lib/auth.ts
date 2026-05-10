export type UserRole = 'user' | 'helper' | 'admin';

export interface User {
  id: string;
  name: string;
  phone: string;
  email: string;
  role: UserRole;
  isVerified: boolean;
  latitude: number;
  longitude: number;
}

const DEMO_USERS: User[] = [
  {
    id: 'user-1',
    name: 'Aisha Patel',
    phone: '+919876543210',
    email: 'user@guardian.link',
    role: 'user',
    isVerified: true,
    latitude: 28.6139,
    longitude: 77.2090,
  },
  {
    id: 'helper-1',
    name: 'Ravi Kumar',
    phone: '+919123456789',
    email: 'helper@guardian.link',
    role: 'helper',
    isVerified: true,
    latitude: 28.6329,
    longitude: 77.2195,
  },
  {
    id: 'admin-1',
    name: 'Admin',
    phone: '+919000000000',
    email: 'admin@guardian.link',
    role: 'admin',
    isVerified: true,
    latitude: 28.6139,
    longitude: 77.2090,
  },
];

export function login(email: string, password: string): User | null {
  if (email === 'user@guardian.link' && password === 'user123') return DEMO_USERS[0];
  if (email === 'helper@guardian.link' && password === 'helper123') return DEMO_USERS[1];
  if (email === 'admin@guardian.link' && password === 'admin123') return DEMO_USERS[2];
  return null;
}

export function register(data: {
  name: string;
  email: string;
  phone: string;
  role: UserRole;
}): User {
  return {
    id: `user-${Date.now()}`,
    name: data.name,
    phone: data.phone,
    email: data.email,
    role: data.role,
    isVerified: false,
    latitude: 28.6139,
    longitude: 77.2090,
  };
}

export function saveUser(user: User): void {
  localStorage.setItem('guardian_user', JSON.stringify(user));
}

export function getUser(): User | null {
  const stored = localStorage.getItem('guardian_user');
  if (!stored) return null;
  try { return JSON.parse(stored) as User; } catch { return null; }
}

export function logout(): void {
  localStorage.removeItem('guardian_user');
}
