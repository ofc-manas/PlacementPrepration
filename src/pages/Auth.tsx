import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { login, register } from '../lib/auth';
import { Code2, Eye, EyeOff } from 'lucide-react';

export default function Auth() {
  const [tab, setTab] = useState<'login' | 'register'>('login');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { setUser } = useAuth();

  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [regForm, setRegForm] = useState({
    name: '', email: '', password: '', college: '', branch: '', graduationYear: '', role: 'student' as 'student' | 'admin',
  });

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    const user = login(loginForm.email, loginForm.password);
    if (user) {
      setUser(user);
      navigate(user.role === 'admin' ? '/admin' : '/dashboard');
    } else {
      setError('Invalid credentials. Try demo@placement.com / demo123');
    }
  }

  function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    if (!regForm.name || !regForm.email || !regForm.password) {
      setError('Please fill all required fields');
      return;
    }
    const user = register(regForm);
    setUser(user);
    navigate(user.role === 'admin' ? '/admin' : '/dashboard');
  }

  return (
    <div className="min-h-screen grid-bg flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
              <Code2 size={20} className="text-white" />
            </div>
            <span className="text-xl font-bold text-white">PlacePrep</span>
          </Link>
          <h1 className="text-2xl font-bold text-white">Welcome Back</h1>
          <p className="text-slate-400 text-sm mt-1">Sign in to continue your preparation</p>
        </div>

        <div className="glow-card bg-[#111827] rounded-xl p-6">
          {/* Tabs */}
          <div className="flex bg-[#1E293B] rounded-lg p-1 mb-6">
            <button
              onClick={() => { setTab('login'); setError(''); }}
              className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors ${tab === 'login' ? 'bg-blue-500 text-white' : 'text-slate-400 hover:text-white'}`}
            >
              Login
            </button>
            <button
              onClick={() => { setTab('register'); setError(''); }}
              className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors ${tab === 'register' ? 'bg-blue-500 text-white' : 'text-slate-400 hover:text-white'}`}
            >
              Register
            </button>
          </div>

          {error && (
            <div className="mb-4 px-3 py-2 bg-red-500/10 border border-red-500/20 rounded-lg text-sm text-red-400">
              {error}
            </div>
          )}

          {tab === 'login' ? (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Email</label>
                <input
                  type="email"
                  value={loginForm.email}
                  onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                  className="input-field"
                  placeholder="demo@placement.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Password</label>
                <div className="relative">
                  <input
                    type={showPass ? 'text' : 'password'}
                    value={loginForm.password}
                    onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                    className="input-field pr-10"
                    placeholder="demo123"
                  />
                  <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300">
                    {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
              <button type="submit" className="btn-primary w-full">Sign In</button>
              <p className="text-xs text-slate-500 text-center">
                Demo: demo@placement.com / demo123 | admin@placement.com / admin123
              </p>
            </form>
          ) : (
            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Full Name</label>
                <input type="text" value={regForm.name} onChange={(e) => setRegForm({ ...regForm, name: e.target.value })} className="input-field" placeholder="John Doe" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Email</label>
                <input type="email" value={regForm.email} onChange={(e) => setRegForm({ ...regForm, email: e.target.value })} className="input-field" placeholder="you@college.edu" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Password</label>
                <input type="password" value={regForm.password} onChange={(e) => setRegForm({ ...regForm, password: e.target.value })} className="input-field" placeholder="Min 6 characters" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1.5">College</label>
                  <input type="text" value={regForm.college} onChange={(e) => setRegForm({ ...regForm, college: e.target.value })} className="input-field" placeholder="IIT Delhi" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1.5">Branch</label>
                  <input type="text" value={regForm.branch} onChange={(e) => setRegForm({ ...regForm, branch: e.target.value })} className="input-field" placeholder="CSE" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1.5">Graduation Year</label>
                  <select value={regForm.graduationYear} onChange={(e) => setRegForm({ ...regForm, graduationYear: e.target.value })} className="input-field">
                    <option value="">Select</option>
                    <option value="2025">2025</option>
                    <option value="2026">2026</option>
                    <option value="2027">2027</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1.5">Role</label>
                  <select value={regForm.role} onChange={(e) => setRegForm({ ...regForm, role: e.target.value as 'student' | 'admin' })} className="input-field">
                    <option value="student">Student</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
              </div>
              <button type="submit" className="btn-primary w-full">Create Account</button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
