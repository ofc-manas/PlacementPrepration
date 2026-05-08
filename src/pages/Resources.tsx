import { useState } from 'react';
import { companies, topicResources, hrQuestions, resumeTemplates } from '../data/resources';
import { ChevronDown, ChevronRight, Building2, BookOpen, MessageSquare, FileText, Download } from 'lucide-react';

type Tab = 'companies' | 'topics' | 'hr' | 'templates';

export default function Resources() {
  const [tab, setTab] = useState<Tab>('companies');
  const [expandedCompany, setExpandedCompany] = useState<string | null>(null);
  const [expandedHr, setExpandedHr] = useState<number | null>(null);

  const tabs: { key: Tab; label: string; icon: typeof Building2 }[] = [
    { key: 'companies', label: 'Company-wise', icon: Building2 },
    { key: 'topics', label: 'Topic-wise', icon: BookOpen },
    { key: 'hr', label: 'HR Questions', icon: MessageSquare },
    { key: 'templates', label: 'Resume Templates', icon: FileText },
  ];

  return (
    <div className="min-h-screen bg-[#0A0F1E]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-2xl font-bold text-white mb-2">Interview Resources</h1>
        <p className="text-slate-400 text-sm mb-6">Curated preparation material for campus placements</p>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg whitespace-nowrap transition-colors ${
                tab === t.key ? 'bg-blue-500 text-white' : 'bg-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <t.icon size={16} /> {t.label}
            </button>
          ))}
        </div>

        {/* Companies */}
        {tab === 'companies' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {companies.map((c) => (
              <div key={c.id} className="glow-card bg-[#111827] rounded-xl overflow-hidden">
                <div className="p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center text-sm font-bold text-white" style={{ backgroundColor: c.color }}>
                      {c.initials}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-white">{c.name}</div>
                      <span className={`badge-${c.difficulty.toLowerCase()}`}>{c.difficulty}</span>
                    </div>
                  </div>
                  <div className="text-xs text-slate-500 mb-3">Rounds: {c.rounds.join(', ')}</div>
                  <button
                    onClick={() => setExpandedCompany(expandedCompany === c.id ? null : c.id)}
                    className="flex items-center gap-1.5 text-xs text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    {expandedCompany === c.id ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                    View Questions
                  </button>
                </div>
                {expandedCompany === c.id && (
                  <div className="border-t border-slate-800 px-5 py-3 bg-[#1E293B]/50">
                    <ul className="space-y-1.5">
                      {c.questions.map((q, i) => (
                        <li key={i} className="text-xs text-slate-400 flex items-start gap-2">
                          <span className="text-blue-400 mt-0.5">-</span> {q}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Topics */}
        {tab === 'topics' && (
          <div className="space-y-4">
            {topicResources.map((t) => (
              <div key={t.id} className="glow-card bg-[#111827] rounded-xl p-5">
                <h3 className="text-base font-semibold text-white mb-3">{t.name}</h3>
                <ul className="space-y-2">
                  {t.points.map((p, i) => (
                    <li key={i} className="text-sm text-slate-400 flex items-start gap-2">
                      <span className="text-blue-400 mt-1 shrink-0">-</span> {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        {/* HR Questions */}
        {tab === 'hr' && (
          <div className="space-y-2">
            {hrQuestions.map((q, i) => (
              <div key={i} className="glow-card bg-[#111827] rounded-lg overflow-hidden">
                <button
                  onClick={() => setExpandedHr(expandedHr === i ? null : i)}
                  className="w-full flex items-center justify-between px-4 py-3 text-left"
                >
                  <span className="text-sm text-slate-300">{q}</span>
                  {expandedHr === i ? <ChevronDown size={16} className="text-slate-500" /> : <ChevronRight size={16} className="text-slate-500" />}
                </button>
                {expandedHr === i && (
                  <div className="px-4 pb-3 border-t border-slate-800">
                    <p className="text-sm text-slate-400 mt-3 leading-relaxed">
                      This is a common HR question. Prepare a structured answer using the STAR method (Situation, Task, Action, Result). Be authentic and concise, relating your response to the role you're applying for.
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Resume Templates */}
        {tab === 'templates' && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {resumeTemplates.map((t) => (
              <div key={t.id} className="glow-card bg-[#111827] rounded-xl p-5 text-center">
                <div className="w-12 h-12 rounded-lg mx-auto mb-3 flex items-center justify-center" style={{ backgroundColor: t.color + '15' }}>
                  <FileText size={24} style={{ color: t.color }} />
                </div>
                <h3 className="text-sm font-semibold text-white mb-1">{t.name}</h3>
                <p className="text-xs text-slate-400 mb-4 leading-relaxed">{t.description}</p>
                <button className="btn-secondary text-xs flex items-center gap-1.5 mx-auto">
                  <Download size={12} /> Download
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
