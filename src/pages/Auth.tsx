import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { login, register } from '../lib/auth';
import { UserRole } from '../lib/auth';
import { Shield, Eye, EyeOff, KeyRound } from 'lucide-react';

export default function Auth() {
  const [tab, setTab] = useState<'login' | 'register'>('login');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const navigate = useNavigate();
  const { setUser } = useAuth();

  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [regForm, setRegForm] = useState({
    name: '', email: '', phone: '', password: '', role: 'user' as UserRole,
  });

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    const user = login(loginForm.email, loginForm.password);
    if (user) {
      setUser(user);
      navigate(user.role === 'admin' ? '/admin' : user.role === 'helper' ? '/helper-map' : '/dashboard');
    } else {
      setError('Invalid credentials. Try user@guardian.link / user123');
    }
  }

  function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    if (!regForm.name || !regForm.email || !regForm.phone) {
      setError('Please fill all required fields');
      return;
    }
    if (!otpSent) {
      setOtpSent(true);
      return;
    }
    if (otp !== '1234') {
      setError('Invalid OTP. Use 1234 for demo.');
      return;
    }
    const user = register(regForm);
    setUser(user);
    navigate(user.role === 'helper' ? '/helper-map' : '/dashboard');
  }

  return (
    <div className="min-h-screen grid-bg flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-10 h-10 bg-red-500 rounded-lg flex items-center justify-center">
              <Shield size={20} className="text-white" />
            </div>
            <span className="text-xl font-bold text-white">GuardianLink</span>
          </Link>
          <h1 className="text-2xl font-bold text-white">Welcome</h1>
          <p className="text-slate-400 text-sm mt-1">Sign in to access emergency services</p>
        </div>

        <div className="glow-card bg-[#111827] rounded-xl p-6">
          <div className="flex bg-[#1E293B] rounded-lg p-1 mb-6">
            <button onClick={() => { setTab('login'); setError(''); setOtpSent(false); }} className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors ${tab === 'login' ? 'bg-red-500 text-white' : 'text-slate-400 hover:text-white'}`}>
              Login
            </button>
            <button onClick={() => { setTab('register'); setError(''); setOtpSent(false); }} className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors ${tab === 'register' ? 'bg-red-500 text-white' : 'text-slate-400 hover:text-white'}`}>
              Register
            </button>
          </div>

          {error && <div className="mb-4 px-3 py-2 bg-red-500/10 border border-red-500/20 rounded-lg text-sm text-red-400">{error}</div>}

          {tab === 'login' ? (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Email</label>
                <input type="email" value={loginForm.email} onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })} className="input-field" placeholder="user@guardian.link" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Password</label>
                <div className="relative">
                  <input type={showPass ? 'text' : 'password'} value={loginForm.password} onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })} className="input-field pr-10" placeholder="user123" />
                  <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300">
                    {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
              <button type="submit" className="btn-primary w-full">Sign In</button>
              <div className="text-xs text-slate-500 text-center space-y-1">
                <p>User: user@guardian.link / user123</p>
                <p>Helper: helper@guardian.link / helper123</p>
                <p>Admin: admin@guardian.link / admin123</p>
              </div>
            </form>
          ) : (
            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Full Name</label>
                <input type="text" value={regForm.name} onChange={(e) => setRegForm({ ...regForm, name: e.target.value })} className="input-field" placeholder="Your name" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Email</label>
                <input type="email" value={regForm.email} onChange={(e) => setRegForm({ ...regForm, email: e.target.value })} className="input-field" placeholder="you@email.com" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Phone Number</label>
                <input type="tel" value={regForm.phone} onChange={(e) => setRegForm({ ...regForm, phone: e.target.value })} className="input-field" placeholder="+91 98765 43210" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Password</label>
                <input type="password" value={regForm.password} onChange={(e) => setRegForm({ ...regForm, password: e.target.value })} className="input-field" placeholder="Min 6 characters" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">I want to</label>
                <select value={regForm.role} onChange={(e) => setRegForm({ ...regForm, role: e.target.value as UserRole })} className="input-field">
                  <option value="user">Get Help (User)</option>
                  <option value="helper">Help Others (Helper)</option>
                </select>
              </div>

              {otpSent && (
                <div className="animate-fade-in">
                  <label className="block text-sm font-medium text-slate-300 mb-1.5">
                    <KeyRound size={14} className="inline mr-1" /> OTP Verification
                  </label>
                  <input type="text" value={otp} onChange={(e) => setOtp(e.target.value)} className="input-field" placeholder="Enter 1234 for demo" maxLength={4} />
                  <p className="text-xs text-slate-500 mt-1">Demo OTP: 1234</p>
                </div>
              )}

              <button type="submit" className="btn-primary w-full">
                {otpSent ? 'Verify & Create Account' : 'Send OTP & Continue'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
