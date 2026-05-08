import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Code2, FileSearch, Brain, BookOpen, Flame, Trophy, Target, TrendingUp, Clock } from 'lucide-react';

const quickAccess = [
  { to: '/practice', icon: Code2, label: 'Go to Practice', color: '#3B82F6', desc: 'Solve DSA questions' },
  { to: '/resume', icon: FileSearch, label: 'Analyze Resume', color: '#10B981', desc: 'AI-powered feedback' },
  { to: '/aptitude', icon: Brain, label: 'Take Quiz', color: '#F59E0B', desc: 'Test your aptitude' },
  { to: '/resources', icon: BookOpen, label: 'Resources', color: '#8B5CF6', desc: 'Interview prep material' },
];

const recentActivity = [
  { text: 'Solved "Two Sum" - Easy', time: '2 hours ago', icon: Trophy, color: '#10B981' },
  { text: 'Completed Quantitative Quiz - 4/5', time: '5 hours ago', icon: Target, color: '#3B82F6' },
  { text: 'Resume analyzed - Score: 72/100', time: '1 day ago', icon: FileSearch, color: '#F59E0B' },
  { text: 'Solved "Valid Parentheses" - Easy', time: '1 day ago', icon: Trophy, color: '#10B981' },
  { text: 'Started Logical Reasoning topic', time: '2 days ago', icon: TrendingUp, color: '#8B5CF6' },
];

export default function Dashboard() {
  const { user } = useAuth();

  const solvedCount = JSON.parse(localStorage.getItem('placement_solved') || '[]').length;
  const resumeScore = localStorage.getItem('placement_resume_score') || '--';
  const aptScores = JSON.parse(localStorage.getItem('placement_apt_scores') || '{}');
  const aptAvg = Object.keys(aptScores).length > 0
    ? Math.round(Object.values(aptScores as Record<string, number>).reduce((a: number, b: number) => a + b, 0) / Object.keys(aptScores).length)
    : '--';

  return (
    <div className="min-h-screen bg-[#0A0F1E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Banner */}
        <div className="glow-card bg-gradient-to-r from-blue-500/10 to-cyan-500/5 rounded-xl p-6 mb-8">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-2xl font-bold text-white">Welcome back, {user?.name || 'Student'}!</h1>
              <p className="text-slate-400 mt-1">Keep up the momentum. Your dream placement awaits.</p>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-amber-500/10 border border-amber-500/20 rounded-lg">
              <Flame size={20} className="text-amber-400" />
              <span className="text-amber-400 font-semibold">7 Day Streak</span>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Questions Solved', value: solvedCount, icon: Code2, color: '#3B82F6', max: 12 },
            { label: 'Resume Score', value: resumeScore, icon: FileSearch, color: '#10B981', max: 100 },
            { label: 'Aptitude Score', value: aptAvg, icon: Brain, color: '#F59E0B', max: 100 },
            { label: 'Day Streak', value: 7, icon: Flame, color: '#EF4444', max: 30 },
          ].map((stat) => (
            <div key={stat.label} className="stat-card">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-slate-400">{stat.label}</span>
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: stat.color + '15' }}>
                  <stat.icon size={16} style={{ color: stat.color }} />
                </div>
              </div>
              <div className="text-2xl font-bold text-white">{stat.value}{typeof stat.value === 'number' && stat.max === 100 ? '/100' : ''}</div>
              {typeof stat.value === 'number' && (
                <div className="mt-2 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full rounded-full transition-all duration-500" style={{ width: `${Math.min((stat.value / stat.max) * 100, 100)}%`, backgroundColor: stat.color }} />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Quick Access */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {quickAccess.map((item) => (
            <Link key={item.to} to={item.to} className="glow-card bg-[#111827] rounded-xl p-5 group hover:scale-[1.02] transition-transform">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-3" style={{ backgroundColor: item.color + '15' }}>
                <item.icon size={20} style={{ color: item.color }} />
              </div>
              <div className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">{item.label}</div>
              <div className="text-xs text-slate-500 mt-0.5">{item.desc}</div>
            </Link>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Activity */}
          <div className="glow-card bg-[#111827] rounded-xl p-6">
            <h2 className="text-lg font-semibold text-white mb-4">Recent Activity</h2>
            <div className="space-y-3">
              {recentActivity.map((act, i) => (
                <div key={i} className="flex items-start gap-3 py-2">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5" style={{ backgroundColor: act.color + '15' }}>
                    <act.icon size={14} style={{ color: act.color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm text-slate-300">{act.text}</div>
                    <div className="flex items-center gap-1 text-xs text-slate-500 mt-0.5">
                      <Clock size={10} /> {act.time}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Progress */}
          <div className="glow-card bg-[#111827] rounded-xl p-6">
            <h2 className="text-lg font-semibold text-white mb-4">Preparation Progress</h2>
            <div className="space-y-4">
              {[
                { label: 'DSA Practice', done: solvedCount, total: 12, color: '#3B82F6' },
                { label: 'Aptitude', done: Object.keys(aptScores).length, total: 4, color: '#F59E0B' },
                { label: 'Resume Analysis', done: resumeScore !== '--' ? 1 : 0, total: 1, color: '#10B981' },
                { label: 'Interview Prep', done: 2, total: 5, color: '#8B5CF6' },
              ].map((p) => (
                <div key={p.label}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm text-slate-300">{p.label}</span>
                    <span className="text-xs text-slate-500">{p.done}/{p.total}</span>
                  </div>
                  <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full rounded-full transition-all duration-700" style={{ width: `${(p.done / p.total) * 100}%`, backgroundColor: p.color }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
