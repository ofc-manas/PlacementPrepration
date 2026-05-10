import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { AlertTriangle, Users, MapPin, Bell, Shield, Activity, Clock, CheckCircle, ArrowRight } from 'lucide-react';
import { mockAlerts } from '../data/mockData';

export default function Dashboard() {
  const { user } = useAuth();

  const activeAlerts = mockAlerts.filter((a) => a.status === 'active').length;
  const resolvedAlerts = mockAlerts.filter((a) => a.status === 'resolved').length;

  return (
    <div className="min-h-screen bg-[#0A0F1E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome */}
        <div className="glow-card bg-gradient-to-r from-red-500/10 to-orange-500/5 rounded-xl p-6 mb-8">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-2xl font-bold text-white">Welcome, {user?.name || 'User'}</h1>
              <p className="text-slate-400 mt-1">Stay safe. Help is always one tap away.</p>
            </div>
            <Link to="/sos" className="btn-primary flex items-center gap-2">
              <AlertTriangle size={18} /> SOS
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Active Alerts', value: activeAlerts, icon: AlertTriangle, color: '#EF4444' },
            { label: 'Resolved', value: resolvedAlerts, icon: CheckCircle, color: '#10B981' },
            { label: 'Helpers Nearby', value: 12, icon: Users, color: '#3B82F6' },
            { label: 'Avg Response', value: '4.2m', icon: Clock, color: '#F59E0B' },
          ].map((s) => (
            <div key={s.label} className="stat-card">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-slate-400">{s.label}</span>
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: s.color + '15' }}>
                  <s.icon size={16} style={{ color: s.color }} />
                </div>
              </div>
              <div className="text-2xl font-bold text-white">{s.value}</div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { to: '/sos', icon: AlertTriangle, label: 'Trigger SOS', desc: 'Send emergency alert', color: '#EF4444' },
            { to: '/contacts', icon: Users, label: 'Emergency Contacts', desc: 'Manage your contacts', color: '#3B82F6' },
            { to: '/incidents', icon: Activity, label: 'Incident History', desc: 'View past alerts', color: '#F59E0B' },
            { to: '/profile', icon: Shield, label: 'My Profile', desc: 'Account settings', color: '#10B981' },
          ].map((item) => (
            <Link key={item.to} to={item.to} className="glow-card bg-[#111827] rounded-xl p-5 group hover:scale-[1.02] transition-transform">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-3" style={{ backgroundColor: item.color + '15' }}>
                <item.icon size={20} style={{ color: item.color }} />
              </div>
              <div className="text-sm font-semibold text-white group-hover:text-red-400 transition-colors">{item.label}</div>
              <div className="text-xs text-slate-500 mt-0.5">{item.desc}</div>
            </Link>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Alerts */}
          <div className="glow-card bg-[#111827] rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-white">Recent Alerts</h2>
              <Link to="/incidents" className="text-xs text-red-400 hover:text-red-300 flex items-center gap-1">
                View All <ArrowRight size={12} />
              </Link>
            </div>
            <div className="space-y-3">
              {mockAlerts.slice(0, 4).map((alert) => (
                <div key={alert.id} className="flex items-start gap-3 p-3 bg-[#1E293B] rounded-lg">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: alert.severity === 'critical' ? '#EF444415' : alert.severity === 'high' ? '#F59E0B15' : '#10B98115' }}>
                    <AlertTriangle size={14} style={{ color: alert.severity === 'critical' ? '#EF4444' : alert.severity === 'high' ? '#F59E0B' : '#10B981' }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-slate-300">{alert.userName}</span>
                      <span className={`badge-${alert.severity}`}>{alert.severity}</span>
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5 flex items-center gap-1">
                      <MapPin size={10} /> {alert.address}
                    </div>
                  </div>
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                    alert.status === 'active' ? 'bg-red-500/15 text-red-400' :
                    alert.status === 'responded' ? 'bg-blue-500/15 text-blue-400' :
                    'bg-slate-500/15 text-slate-400'
                  }`}>
                    {alert.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Safety Status */}
          <div className="glow-card bg-[#111827] rounded-xl p-6">
            <h2 className="text-lg font-semibold text-white mb-4">Safety Status</h2>
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-4 bg-emerald-500/5 border border-emerald-500/20 rounded-lg">
                <CheckCircle size={20} className="text-emerald-400" />
                <div>
                  <div className="text-sm font-medium text-emerald-400">Location Active</div>
                  <div className="text-xs text-slate-500">GPS tracking is enabled</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-blue-500/5 border border-blue-500/20 rounded-lg">
                <Bell size={20} className="text-blue-400" />
                <div>
                  <div className="text-sm font-medium text-blue-400">Notifications On</div>
                  <div className="text-xs text-slate-500">Push and SMS alerts active</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-amber-500/5 border border-amber-500/20 rounded-lg">
                <Users size={20} className="text-amber-400" />
                <div>
                  <div className="text-sm font-medium text-amber-400">3 Emergency Contacts</div>
                  <div className="text-xs text-slate-500">Contacts will be notified on SOS</div>
                </div>
              </div>
            </div>

            <div className="mt-6 p-4 bg-[#1E293B] rounded-lg">
              <div className="text-xs text-slate-500 mb-2">Your Location</div>
              <div className="text-sm text-slate-300 font-mono">
                {user?.latitude.toFixed(4)}, {user?.longitude.toFixed(4)}
              </div>
              <div className="text-xs text-slate-500 mt-1">New Delhi, India</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
