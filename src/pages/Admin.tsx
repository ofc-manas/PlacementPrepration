import { useState } from 'react';
import { adminStats, mockAlerts } from '../data/mockData';
import { Users, AlertTriangle, Clock, Shield, Activity, MapPin, CheckCircle, XCircle, BarChart3 } from 'lucide-react';

export default function AdminDashboard() {
  const [alertFilter, setAlertFilter] = useState<'all' | 'active' | 'resolved' | 'false'>('all');

  const filteredAlerts = mockAlerts.filter((a) => {
    if (alertFilter === 'false') return a.category === 'False Alarm';
    if (alertFilter === 'all') return true;
    return a.status === alertFilter;
  });

  const maxWeekly = Math.max(...adminStats.weeklyAlerts);

  return (
    <div className="min-h-screen bg-[#0A0F1E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white">Admin Dashboard</h1>
            <p className="text-slate-400 text-sm mt-1">Platform analytics and incident moderation</p>
          </div>
          <span className="px-3 py-1 bg-red-500/10 text-red-400 text-xs font-medium rounded-full">Admin</span>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {[
            { label: 'Total Users', value: adminStats.totalUsers.toLocaleString(), icon: Users, color: '#3B82F6' },
            { label: 'Active Helpers', value: adminStats.activeHelpers, icon: Shield, color: '#10B981' },
            { label: 'Alerts Today', value: adminStats.alertsToday, icon: AlertTriangle, color: '#EF4444' },
            { label: 'Avg Response', value: adminStats.avgResponseTime, icon: Clock, color: '#F59E0B' },
            { label: 'False Alert Rate', value: adminStats.falseAlertRate, icon: XCircle, color: '#8B5CF6' },
            { label: 'High-Risk Zones', value: adminStats.highRiskZones, icon: MapPin, color: '#EC4899' },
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Weekly Alerts Chart */}
          <div className="glow-card bg-[#111827] rounded-xl p-6">
            <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
              <BarChart3 size={16} className="text-blue-400" /> Weekly Alerts
            </h3>
            <div className="flex items-end gap-2 h-40">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => (
                <div key={day} className="flex-1 flex flex-col items-center gap-1">
                  <div className="w-full bg-[#1E293B] rounded-t-md relative overflow-hidden" style={{ height: '100%' }}>
                    <div
                      className="absolute bottom-0 w-full bg-red-500/60 rounded-t-md transition-all duration-700"
                      style={{ height: `${(adminStats.weeklyAlerts[i] / maxWeekly) * 100}%` }}
                    />
                  </div>
                  <span className="text-xs text-slate-500">{day}</span>
                  <span className="text-xs text-slate-400 font-mono">{adminStats.weeklyAlerts[i]}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Category Breakdown */}
          <div className="glow-card bg-[#111827] rounded-xl p-6">
            <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
              <Activity size={16} className="text-amber-400" /> Category Breakdown
            </h3>
            <div className="space-y-3">
              {Object.entries(adminStats.categoryBreakdown).map(([cat, pct]) => (
                <div key={cat}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-slate-300">{cat}</span>
                    <span className="text-xs text-slate-500">{pct}%</span>
                  </div>
                  <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: cat === 'Safety' ? '#EF4444' : cat === 'Medical' ? '#3B82F6' : cat === 'Road Accident' ? '#F59E0B' : '#64748B',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Incident Moderation */}
        <div className="mt-6 glow-card bg-[#111827] rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-white flex items-center gap-2">
              <AlertTriangle size={16} className="text-red-400" /> Incident Moderation
            </h3>
            <div className="flex gap-1.5">
              {(['all', 'active', 'resolved', 'false'] as const).map((f) => (
                <button key={f} onClick={() => setAlertFilter(f)} className={`px-2.5 py-1 text-xs rounded-md capitalize transition-colors ${alertFilter === f ? 'bg-red-500 text-white' : 'bg-slate-800 text-slate-400 hover:text-white'}`}>
                  {f === 'false' ? 'False Alarm' : f}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-800">
                  <th className="text-left py-2 text-xs font-medium text-slate-500">User</th>
                  <th className="text-left py-2 text-xs font-medium text-slate-500">Location</th>
                  <th className="text-left py-2 text-xs font-medium text-slate-500">Category</th>
                  <th className="text-left py-2 text-xs font-medium text-slate-500">Severity</th>
                  <th className="text-left py-2 text-xs font-medium text-slate-500">Status</th>
                  <th className="text-right py-2 text-xs font-medium text-slate-500">Responders</th>
                </tr>
              </thead>
              <tbody>
                {filteredAlerts.map((alert) => (
                  <tr key={alert.id} className="border-b border-slate-800/50">
                    <td className="py-2.5 text-slate-300">{alert.userName}</td>
                    <td className="py-2.5 text-slate-400 text-xs">{alert.address}</td>
                    <td className="py-2.5 text-slate-400">{alert.category}</td>
                    <td className="py-2.5"><span className={`badge-${alert.severity}`}>{alert.severity}</span></td>
                    <td className="py-2.5">
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                        alert.status === 'active' ? 'bg-red-500/15 text-red-400' :
                        alert.status === 'responded' ? 'bg-blue-500/15 text-blue-400' :
                        alert.status === 'resolved' ? 'bg-emerald-500/15 text-emerald-400' :
                        'bg-slate-500/15 text-slate-400'
                      }`}>
                        {alert.status}
                      </span>
                    </td>
                    <td className="py-2.5 text-right text-slate-400">{alert.responders.length}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* User Management */}
        <div className="mt-6 glow-card bg-[#111827] rounded-xl p-6">
          <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
            <Users size={16} className="text-blue-400" /> User Management
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-800">
                  <th className="text-left py-2 text-xs font-medium text-slate-500">Name</th>
                  <th className="text-left py-2 text-xs font-medium text-slate-500">Role</th>
                  <th className="text-left py-2 text-xs font-medium text-slate-500">Phone</th>
                  <th className="text-left py-2 text-xs font-medium text-slate-500">Verified</th>
                  <th className="text-right py-2 text-xs font-medium text-slate-500">Alerts</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { name: 'Aisha Patel', role: 'user', phone: '+919876543210', verified: true, alerts: 3 },
                  { name: 'Ravi Kumar', role: 'helper', phone: '+919123456789', verified: true, alerts: 0 },
                  { name: 'Neha Singh', role: 'user', phone: '+919234567890', verified: true, alerts: 1 },
                  { name: 'Amit Verma', role: 'helper', phone: '+919345678901', verified: true, alerts: 0 },
                  { name: 'Sana Ali', role: 'user', phone: '+919456789012', verified: false, alerts: 2 },
                ].map((u, i) => (
                  <tr key={i} className="border-b border-slate-800/50">
                    <td className="py-2.5 text-slate-300">{u.name}</td>
                    <td className="py-2.5">
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                        u.role === 'helper' ? 'bg-blue-500/15 text-blue-400' : 'bg-emerald-500/15 text-emerald-400'
                      }`}>{u.role}</span>
                    </td>
                    <td className="py-2.5 text-slate-400 text-xs">{u.phone}</td>
                    <td className="py-2.5">
                      {u.verified ? <CheckCircle size={14} className="text-emerald-400" /> : <XCircle size={14} className="text-red-400" />}
                    </td>
                    <td className="py-2.5 text-right text-slate-400">{u.alerts}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
