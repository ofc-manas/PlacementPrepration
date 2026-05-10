import { useState } from 'react';
import { mockAlerts, Alert } from '../data/mockData';
import { MapPin, Navigation, Phone, AlertTriangle, Filter } from 'lucide-react';

export default function HelperMap() {
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);
  const [radiusFilter, setRadiusFilter] = useState(5);
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'responded'>('all');

  const filteredAlerts = mockAlerts.filter((a) => {
    if (statusFilter !== 'all' && a.status !== statusFilter) return false;
    return true;
  });

  function handleRespond(alert: Alert) {
    setSelectedAlert({ ...alert, status: 'responded', responders: [...alert.responders, 'You'] });
  }

  return (
    <div className="min-h-screen bg-[#0A0F1E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-white">Nearby Alerts</h1>
            <p className="text-slate-400 text-sm mt-1">Help people in need within your area</p>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-lg">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-sm text-emerald-400 font-medium">Online</span>
          </div>
        </div>

        {/* Filters */}
        <div className="glow-card bg-[#111827] rounded-xl p-4 mb-6">
          <div className="flex items-center gap-2 mb-3">
            <Filter size={14} className="text-slate-400" />
            <span className="text-sm font-medium text-slate-300">Filters</span>
          </div>
          <div className="flex flex-wrap gap-3">
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-500">Radius:</span>
              {[1, 3, 5, 10].map((r) => (
                <button key={r} onClick={() => setRadiusFilter(r)} className={`px-2.5 py-1 text-xs rounded-md transition-colors ${radiusFilter === r ? 'bg-red-500 text-white' : 'bg-slate-800 text-slate-400 hover:text-white'}`}>
                  {r} km
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-500">Status:</span>
              {(['all', 'active', 'responded'] as const).map((s) => (
                <button key={s} onClick={() => setStatusFilter(s)} className={`px-2.5 py-1 text-xs rounded-md transition-colors capitalize ${statusFilter === s ? 'bg-red-500 text-white' : 'bg-slate-800 text-slate-400 hover:text-white'}`}>
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Map Area */}
          <div className="lg:col-span-8">
            <div className="glow-card bg-[#111827] rounded-xl overflow-hidden">
              <div className="h-96 bg-[#1E293B] relative flex items-center justify-center">
                {/* Simulated map with alert markers */}
                <div className="text-center">
                  <MapPin size={32} className="text-slate-600 mx-auto mb-2" />
                  <p className="text-sm text-slate-500">Map view - {filteredAlerts.length} alerts in {radiusFilter}km radius</p>
                </div>

                {/* Alert markers */}
                {filteredAlerts.map((alert, i) => (
                  <button
                    key={alert.id}
                    onClick={() => setSelectedAlert(alert)}
                    className={`absolute w-6 h-6 rounded-full flex items-center justify-center transition-all ${
                      selectedAlert?.id === alert.id ? 'ring-2 ring-red-500/50 scale-125' : ''
                    } ${alert.status === 'active' ? 'bg-red-500 animate-pulse' : alert.status === 'responded' ? 'bg-blue-500' : 'bg-slate-500'}`}
                    style={{ top: `${20 + i * 18}%`, left: `${25 + i * 15}%` }}
                    title={alert.userName}
                  >
                    <AlertTriangle size={12} className="text-white" />
                  </button>
                ))}

                {/* Your position */}
                <div className="absolute bottom-8 left-8 w-4 h-4 bg-emerald-400 rounded-full ring-4 ring-emerald-400/30" title="Your location" />
              </div>
            </div>
          </div>

          {/* Alert List */}
          <div className="lg:col-span-4 space-y-3 max-h-[432px] overflow-y-auto scrollbar-thin pr-1">
            {filteredAlerts.map((alert) => (
              <div
                key={alert.id}
                onClick={() => setSelectedAlert(alert)}
                className={`glow-card bg-[#111827] rounded-lg p-4 cursor-pointer transition-all ${
                  selectedAlert?.id === alert.id ? 'border-red-500/40 bg-red-500/5' : ''
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-white">{alert.userName}</span>
                      <span className={`badge-${alert.severity}`}>{alert.severity}</span>
                    </div>
                    <div className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                      <MapPin size={10} /> {alert.address}
                    </div>
                    {alert.message && (
                      <p className="text-xs text-slate-400 mt-1 truncate">"{alert.message}"</p>
                    )}
                  </div>
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-full shrink-0 ${
                    alert.status === 'active' ? 'bg-red-500/15 text-red-400' :
                    alert.status === 'responded' ? 'bg-blue-500/15 text-blue-400' :
                    'bg-emerald-500/15 text-emerald-400'
                  }`}>
                    {alert.status}
                  </span>
                </div>
                {alert.status === 'active' && (
                  <button
                    onClick={(e) => { e.stopPropagation(); handleRespond(alert); }}
                    className="mt-3 w-full btn-primary text-xs py-1.5 flex items-center justify-center gap-1.5"
                  >
                    <Navigation size={12} /> Respond & Navigate
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Selected Alert Detail */}
        {selectedAlert && (
          <div className="mt-6 glow-card bg-[#111827] rounded-xl p-6 animate-fade-in">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">Alert Details</h3>
              <span className={`badge-${selectedAlert.severity}`}>{selectedAlert.severity}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-3 bg-[#1E293B] rounded-lg">
                <div className="text-xs text-slate-500 mb-1">Person</div>
                <div className="text-sm text-white">{selectedAlert.userName}</div>
              </div>
              <div className="p-3 bg-[#1E293B] rounded-lg">
                <div className="text-xs text-slate-500 mb-1">Location</div>
                <div className="text-sm text-white">{selectedAlert.address}</div>
                <div className="text-xs text-slate-500 font-mono mt-0.5">{selectedAlert.latitude}, {selectedAlert.longitude}</div>
              </div>
              <div className="p-3 bg-[#1E293B] rounded-lg">
                <div className="text-xs text-slate-500 mb-1">Responders</div>
                <div className="text-sm text-white">{selectedAlert.responders.length > 0 ? selectedAlert.responders.join(', ') : 'None yet'}</div>
              </div>
            </div>
            {selectedAlert.message && (
              <div className="mt-4 p-3 bg-red-500/5 border border-red-500/20 rounded-lg">
                <div className="text-xs text-red-400 mb-1">Message</div>
                <p className="text-sm text-slate-300">"{selectedAlert.message}"</p>
              </div>
            )}
            <div className="mt-4 flex gap-3">
              <button className="btn-primary flex items-center gap-2 text-sm">
                <Navigation size={14} /> Navigate
              </button>
              <button className="btn-secondary flex items-center gap-2 text-sm">
                <Phone size={14} /> Call
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
