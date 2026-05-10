import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Shield, MapPin, Save, CheckCircle } from 'lucide-react';

export default function Profile() {
  const { user } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    email: user?.email || '',
  });
  const [saved, setSaved] = useState(false);

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="min-h-screen bg-[#0A0F1E]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-2xl font-bold text-white mb-2">My Profile</h1>
        <p className="text-slate-400 text-sm mb-8">Manage your account and safety settings</p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Profile Card */}
          <div className="glow-card bg-[#111827] rounded-xl p-6 text-center">
            <div className="w-20 h-20 rounded-full bg-red-500/15 flex items-center justify-center text-2xl font-bold text-red-400 mx-auto mb-4">
              {user?.name.split(' ').map((n) => n[0]).join('')}
            </div>
            <h2 className="text-lg font-semibold text-white">{user?.name}</h2>
            <p className="text-sm text-slate-400 mt-1">{user?.email}</p>
            <div className="mt-3">
              <span className={`text-xs font-medium px-3 py-1 rounded-full ${
                user?.role === 'admin' ? 'bg-red-500/15 text-red-400' :
                user?.role === 'helper' ? 'bg-blue-500/15 text-blue-400' :
                'bg-emerald-500/15 text-emerald-400'
              }`}>
                {user?.role?.charAt(0).toUpperCase()}{user?.role?.slice(1)}
              </span>
            </div>
            {user?.isVerified && (
              <div className="flex items-center justify-center gap-1 text-xs text-emerald-400 mt-3">
                <CheckCircle size={12} /> Verified
              </div>
            )}
          </div>

          {/* Edit Form */}
          <div className="lg:col-span-2 glow-card bg-[#111827] rounded-xl p-6">
            <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
              <User size={16} className="text-blue-400" /> Personal Information
            </h3>
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs text-slate-400 mb-1.5">Full Name</label>
                <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-field" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-slate-400 mb-1.5">Email</label>
                  <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input-field" />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1.5">Phone</label>
                  <input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="input-field" />
                </div>
              </div>
              <button type="submit" className="btn-primary flex items-center gap-2 text-sm">
                {saved ? <><CheckCircle size={14} /> Saved!</> : <><Save size={14} /> Save Changes</>}
              </button>
            </form>
          </div>
        </div>

        {/* Settings */}
        <div className="mt-6 glow-card bg-[#111827] rounded-xl p-6">
          <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
            <Shield size={16} className="text-amber-400" /> Safety Settings
          </h3>
          <div className="space-y-4">
            {[
              { label: 'Live Location Sharing', desc: 'Share your location with trusted contacts', enabled: true },
              { label: 'Push Notifications', desc: 'Receive alerts for nearby emergencies', enabled: true },
              { label: 'SMS Alerts', desc: 'Send SMS to emergency contacts on SOS', enabled: true },
              { label: 'Voice Call Alerts', desc: 'Automated voice calls to contacts', enabled: false },
              { label: 'Shake to SOS', desc: 'Shake phone to trigger emergency alert', enabled: false },
            ].map((setting) => (
              <div key={setting.label} className="flex items-center justify-between p-3 bg-[#1E293B] rounded-lg">
                <div>
                  <div className="text-sm text-white">{setting.label}</div>
                  <div className="text-xs text-slate-500">{setting.desc}</div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" defaultChecked={setting.enabled} className="sr-only peer" />
                  <div className="w-9 h-5 bg-slate-700 peer-checked:bg-red-500 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all" />
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Location */}
        <div className="mt-6 glow-card bg-[#111827] rounded-xl p-6">
          <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
            <MapPin size={16} className="text-emerald-400" /> Current Location
          </h3>
          <div className="p-4 bg-[#1E293B] rounded-lg">
            <div className="flex items-center gap-2 text-sm text-emerald-400 mb-2">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> Active
            </div>
            <div className="text-sm text-white font-mono">{user?.latitude.toFixed(4)}, {user?.longitude.toFixed(4)}</div>
            <div className="text-xs text-slate-500 mt-1">New Delhi, India</div>
          </div>
        </div>
      </div>
    </div>
  );
}
