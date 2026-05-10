import { useState } from 'react';
import SOSButton from '../components/SOSButton';
import { MapPin, Phone, MessageSquare, Bell, CheckCircle, Clock, AlertTriangle, Navigation, X } from 'lucide-react';

interface ActiveAlert {
  id: string;
  triggeredAt: Date;
  address: string;
  responders: { name: string; eta: string; status: string }[];
  contactsNotified: number;
  severity: string;
}

export default function SOSPage() {
  const [alert, setAlert] = useState<ActiveAlert | null>(null);
  const [message, setMessage] = useState('');
  const [showDetails, setShowDetails] = useState(false);

  function handleSOS() {
    setAlert({
      id: `alert-${Date.now()}`,
      triggeredAt: new Date(),
      address: 'Connaught Place, New Delhi',
      responders: [
        { name: 'Ravi Kumar', eta: '3 min', status: 'en_route' },
        { name: 'Amit Verma', eta: '5 min', status: 'accepted' },
      ],
      contactsNotified: 3,
      severity: 'critical',
    });
  }

  function closeAlert() {
    setAlert(null);
    setMessage('');
  }

  return (
    <div className="min-h-screen bg-[#0A0F1E]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-2xl font-bold text-white mb-2">Emergency SOS</h1>
        <p className="text-slate-400 text-sm mb-8">Press the button to alert nearby helpers and emergency contacts</p>

        {!alert ? (
          <div className="flex flex-col items-center justify-center py-16">
            {/* SOS Button */}
            <SOSButton onActivate={handleSOS} size="lg" />

            <p className="text-sm text-slate-500 mt-6 text-center max-w-xs">
              Double-tap to confirm. Your location and alert will be shared instantly.
            </p>

            {/* Optional Message */}
            <div className="w-full max-w-md mt-10">
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Add a message (optional)</label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="input-field h-20 resize-none"
                placeholder="Describe your emergency..."
              />
            </div>

            {/* Quick Info */}
            <div className="w-full max-w-md mt-8 grid grid-cols-2 gap-3">
              <div className="p-3 bg-[#111827] rounded-lg border border-slate-800">
                <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                  <MapPin size={12} /> Your Location
                </div>
                <div className="text-sm text-white font-mono">28.6139, 77.2090</div>
              </div>
              <div className="p-3 bg-[#111827] rounded-lg border border-slate-800">
                <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                  <Phone size={12} /> Emergency Contacts
                </div>
                <div className="text-sm text-white">3 contacts</div>
              </div>
            </div>
          </div>
        ) : (
          <div className="animate-fade-in space-y-6">
            {/* Alert Active Banner */}
            <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-6 text-center">
              <div className="flex items-center justify-center gap-2 mb-2">
                <AlertTriangle size={20} className="text-red-400" />
                <span className="text-lg font-bold text-red-400">ALERT ACTIVE</span>
              </div>
              <p className="text-sm text-slate-400">Help is on the way. Stay calm and stay on this screen.</p>
              <div className="flex items-center justify-center gap-1 text-xs text-slate-500 mt-2">
                <Clock size={12} /> Triggered at {alert.triggeredAt.toLocaleTimeString()}
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="glow-card bg-[#111827] rounded-xl overflow-hidden">
              <div className="h-48 bg-[#1E293B] flex items-center justify-center relative">
                <div className="text-center">
                  <MapPin size={32} className="text-red-400 mx-auto mb-2" />
                  <p className="text-sm text-slate-300">{alert.address}</p>
                  <p className="text-xs text-slate-500 font-mono mt-1">28.6139, 77.2090</p>
                </div>
                {/* Simulated helper markers */}
                <div className="absolute top-8 right-12 w-4 h-4 bg-blue-500 rounded-full animate-pulse" title="Helper nearby" />
                <div className="absolute bottom-12 left-16 w-4 h-4 bg-blue-500 rounded-full animate-pulse" title="Helper nearby" />
              </div>
            </div>

            {/* Responders */}
            <div className="glow-card bg-[#111827] rounded-xl p-6">
              <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                <Navigation size={16} className="text-blue-400" /> Responders En Route
              </h3>
              <div className="space-y-3">
                {alert.responders.map((r) => (
                  <div key={r.name} className="flex items-center justify-between p-3 bg-[#1E293B] rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-xs font-semibold text-blue-400">
                        {r.name.split(' ').map((n) => n[0]).join('')}
                      </div>
                      <div>
                        <div className="text-sm text-white">{r.name}</div>
                        <div className="text-xs text-slate-500">ETA: {r.eta}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                        r.status === 'en_route' ? 'bg-emerald-500/15 text-emerald-400' : 'bg-blue-500/15 text-blue-400'
                      }`}>
                        {r.status === 'en_route' ? 'En Route' : 'Accepted'}
                      </span>
                      <button className="p-1.5 bg-emerald-500/10 text-emerald-400 rounded-md hover:bg-emerald-500/20 transition-colors">
                        <Phone size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Notifications Sent */}
            <div className="glow-card bg-[#111827] rounded-xl p-6">
              <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                <Bell size={16} className="text-amber-400" /> Notifications Sent
              </h3>
              <div className="space-y-2">
                {[
                  { type: 'Push', target: '3 nearby helpers', status: 'delivered' },
                  { type: 'SMS', target: '3 emergency contacts', status: 'delivered' },
                  { type: 'Voice', target: 'Rajesh Patel (Father)', status: 'delivered' },
                ].map((n, i) => (
                  <div key={i} className="flex items-center justify-between p-2.5 bg-[#1E293B] rounded-lg text-sm">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-medium text-slate-400 w-12">{n.type}</span>
                      <span className="text-slate-300">{n.target}</span>
                    </div>
                    <span className="flex items-center gap-1 text-xs text-emerald-400">
                      <CheckCircle size={12} /> {n.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button onClick={() => setShowDetails(!showDetails)} className="btn-secondary flex-1 flex items-center justify-center gap-2">
                <MessageSquare size={16} /> {showDetails ? 'Hide Details' : 'View Details'}
              </button>
              <button onClick={closeAlert} className="flex-1 px-6 py-2.5 bg-slate-800 text-slate-300 font-medium rounded-lg hover:bg-slate-700 transition-colors flex items-center justify-center gap-2">
                <X size={16} /> Close Alert
              </button>
            </div>

            {showDetails && (
              <div className="glow-card bg-[#111827] rounded-xl p-6 animate-fade-in">
                <h3 className="text-sm font-semibold text-white mb-3">Alert Details</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between"><span className="text-slate-400">Alert ID</span><span className="text-white font-mono">{alert.id}</span></div>
                  <div className="flex justify-between"><span className="text-slate-400">Severity</span><span className="badge-critical">{alert.severity}</span></div>
                  <div className="flex justify-between"><span className="text-slate-400">Address</span><span className="text-white">{alert.address}</span></div>
                  <div className="flex justify-between"><span className="text-slate-400">Message</span><span className="text-white">{message || 'No message'}</span></div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
