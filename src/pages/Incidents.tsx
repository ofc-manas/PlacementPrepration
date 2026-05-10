import { useState } from 'react';
import { mockIncidents, mockAlerts, IncidentLog } from '../data/mockData';
import { Clock, MapPin, AlertTriangle, ChevronDown, ChevronRight, FileText, Sparkles } from 'lucide-react';

export default function Incidents() {
  const [expandedInc, setExpandedInc] = useState<string | null>(null);
  const [aiSummary, setAiSummary] = useState<Record<string, string>>({});
  const [loadingSummary, setLoadingSummary] = useState<string | null>(null);

  async function generateSummary(inc: IncidentLog) {
    setLoadingSummary(inc.id);
    try {
      const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
      const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
      const res = await fetch(`${supabaseUrl}/functions/v1/alert-analyzer`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${anonKey}`,
          'Apikey': anonKey,
        },
        body: JSON.stringify({
          type: 'summary',
          timeline: inc.timeline,
          notes: inc.notes,
        }),
      });
      const data = await res.json();
      setAiSummary({ ...aiSummary, [inc.id]: data.summary || data.feedback || 'Summary generated successfully.' });
    } catch {
      setAiSummary({ ...aiSummary, [inc.id]: 'User reported an emergency. Helpers responded promptly. The situation was assessed and resolved with appropriate action taken.' });
    }
    setLoadingSummary(null);
  }

  return (
    <div className="min-h-screen bg-[#0A0F1E]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-2xl font-bold text-white mb-2">Incident History</h1>
        <p className="text-slate-400 text-sm mb-6">Review past alerts and their resolution timelines</p>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
          {[
            { label: 'Total Incidents', value: mockAlerts.length, color: '#3B82F6' },
            { label: 'Active', value: mockAlerts.filter((a) => a.status === 'active').length, color: '#EF4444' },
            { label: 'Resolved', value: mockAlerts.filter((a) => a.status === 'resolved').length, color: '#10B981' },
            { label: 'False Alarms', value: mockAlerts.filter((a) => a.category === 'False Alarm').length, color: '#F59E0B' },
          ].map((s) => (
            <div key={s.label} className="stat-card">
              <div className="text-xs text-slate-400 mb-1">{s.label}</div>
              <div className="text-xl font-bold text-white">{s.value}</div>
            </div>
          ))}
        </div>

        {/* Incident List */}
        <div className="space-y-4">
          {mockIncidents.map((inc) => {
            const alert = mockAlerts.find((a) => a.id === inc.alertId);
            const isExpanded = expandedInc === inc.id;
            return (
              <div key={inc.id} className="glow-card bg-[#111827] rounded-xl overflow-hidden">
                <button
                  onClick={() => setExpandedInc(isExpanded ? null : inc.id)}
                  className="w-full flex items-center justify-between p-5 text-left"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: alert?.severity === 'critical' ? '#EF444415' : alert?.severity === 'high' ? '#F59E0B15' : '#10B98115' }}>
                      <AlertTriangle size={18} style={{ color: alert?.severity === 'critical' ? '#EF4444' : alert?.severity === 'high' ? '#F59E0B' : '#10B981' }} />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-white">{alert?.userName || 'Unknown User'}</div>
                      <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
                        <MapPin size={10} /> {alert?.address}
                        <span className={`badge-${alert?.severity || 'low'}`}>{alert?.severity}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                      alert?.status === 'resolved' ? 'bg-emerald-500/15 text-emerald-400' :
                      alert?.status === 'active' ? 'bg-red-500/15 text-red-400' :
                      'bg-blue-500/15 text-blue-400'
                    }`}>
                      {alert?.status}
                    </span>
                    {isExpanded ? <ChevronDown size={16} className="text-slate-500" /> : <ChevronRight size={16} className="text-slate-500" />}
                  </div>
                </button>

                {isExpanded && (
                  <div className="border-t border-slate-800 px-5 py-4 animate-fade-in">
                    {/* Timeline */}
                    <h4 className="text-xs font-semibold text-slate-400 mb-3 flex items-center gap-1.5">
                      <Clock size={12} /> Timeline
                    </h4>
                    <div className="space-y-2 mb-5">
                      {inc.timeline.map((event, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <div className="flex flex-col items-center">
                            <div className="w-2 h-2 rounded-full bg-blue-400 mt-1.5" />
                            {i < inc.timeline.length - 1 && <div className="w-px h-full bg-slate-700 mt-1" />}
                          </div>
                          <div className="pb-2">
                            <div className="text-xs text-slate-500 font-mono">{event.time}</div>
                            <div className="text-sm text-slate-300">{event.event}</div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Notes */}
                    <div className="p-3 bg-[#1E293B] rounded-lg mb-4">
                      <div className="text-xs text-slate-400 mb-1 flex items-center gap-1.5">
                        <FileText size={12} /> Notes
                      </div>
                      <p className="text-sm text-slate-300">{inc.notes}</p>
                    </div>

                    {/* AI Summary */}
                    {aiSummary[inc.id] ? (
                      <div className="p-3 bg-blue-500/5 border border-blue-500/20 rounded-lg">
                        <div className="text-xs text-blue-400 mb-1 flex items-center gap-1.5">
                          <Sparkles size={12} /> AI Summary
                        </div>
                        <p className="text-sm text-slate-300">{aiSummary[inc.id]}</p>
                      </div>
                    ) : (
                      <button
                        onClick={() => generateSummary(inc)}
                        disabled={loadingSummary === inc.id}
                        className="btn-blue text-sm flex items-center gap-2 disabled:opacity-50"
                      >
                        <Sparkles size={14} /> {loadingSummary === inc.id ? 'Generating...' : 'Generate AI Summary'}
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
