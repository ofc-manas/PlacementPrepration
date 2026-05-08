import { useState } from 'react';
import { Users, Code2, Brain, FileSearch, Plus, Upload } from 'lucide-react';

const mockUsers = [
  { name: 'Priya Sharma', college: 'IIT Bombay', branch: 'CSE', solved: 45, lastActive: '2 hours ago' },
  { name: 'Rahul Verma', college: 'NIT Trichy', branch: 'IT', solved: 38, lastActive: '5 hours ago' },
  { name: 'Ananya Gupta', college: 'BITS Pilani', branch: 'CSE', solved: 52, lastActive: '1 day ago' },
  { name: 'Vikram Singh', college: 'DTU', branch: 'ECE', solved: 29, lastActive: '3 days ago' },
  { name: 'Meera Patel', college: 'VIT Vellore', branch: 'CSE', solved: 41, lastActive: '1 hour ago' },
];

export default function AdminDashboard() {
  const [form, setForm] = useState({ title: '', description: '', difficulty: 'Easy', topic: 'Array', tags: '' });
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 2000);
    setForm({ title: '', description: '', difficulty: 'Easy', topic: 'Array', tags: '' });
  }

  return (
    <div className="min-h-screen bg-[#0A0F1E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white">Admin Dashboard</h1>
            <p className="text-slate-400 text-sm mt-1">Manage platform content and users</p>
          </div>
          <span className="px-3 py-1 bg-red-500/10 text-red-400 text-xs font-medium rounded-full">Admin</span>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Users', value: '1,247', icon: Users, color: '#3B82F6' },
            { label: 'Questions Added', value: '523', icon: Code2, color: '#10B981' },
            { label: 'Quizzes Taken', value: '3,891', icon: Brain, color: '#F59E0B' },
            { label: 'Resumes Analyzed', value: '856', icon: FileSearch, color: '#8B5CF6' },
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
          {/* Add Question Form */}
          <div className="glow-card bg-[#111827] rounded-xl p-6">
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Plus size={18} className="text-blue-400" /> Add Question
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Title</label>
                <input type="text" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="input-field" placeholder="e.g., Two Sum" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Description</label>
                <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="input-field h-24 resize-none" placeholder="Problem statement..." />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1.5">Difficulty</label>
                  <select value={form.difficulty} onChange={(e) => setForm({ ...form, difficulty: e.target.value })} className="input-field">
                    <option>Easy</option>
                    <option>Medium</option>
                    <option>Hard</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1.5">Topic</label>
                  <select value={form.topic} onChange={(e) => setForm({ ...form, topic: e.target.value })} className="input-field">
                    <option>Array</option>
                    <option>LinkedList</option>
                    <option>Tree</option>
                    <option>Graph</option>
                    <option>DP</option>
                    <option>String</option>
                    <option>Stack</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Tags (comma separated)</label>
                <input type="text" value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} className="input-field" placeholder="HashMap, Array" />
              </div>
              <button type="submit" className="btn-primary w-full">
                {submitted ? 'Question Added!' : 'Add Question'}
              </button>
            </form>
          </div>

          {/* User Management */}
          <div className="glow-card bg-[#111827] rounded-xl p-6">
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Users size={18} className="text-blue-400" /> User Management
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-800">
                    <th className="text-left py-2 text-xs font-medium text-slate-500">Name</th>
                    <th className="text-left py-2 text-xs font-medium text-slate-500">College</th>
                    <th className="text-left py-2 text-xs font-medium text-slate-500">Branch</th>
                    <th className="text-right py-2 text-xs font-medium text-slate-500">Solved</th>
                    <th className="text-right py-2 text-xs font-medium text-slate-500">Last Active</th>
                  </tr>
                </thead>
                <tbody>
                  {mockUsers.map((u, i) => (
                    <tr key={i} className="border-b border-slate-800/50">
                      <td className="py-2.5 text-slate-300">{u.name}</td>
                      <td className="py-2.5 text-slate-400">{u.college}</td>
                      <td className="py-2.5 text-slate-400">{u.branch}</td>
                      <td className="py-2.5 text-right text-emerald-400 font-medium">{u.solved}</td>
                      <td className="py-2.5 text-right text-slate-500 text-xs">{u.lastActive}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Resource Upload */}
        <div className="glow-card bg-[#111827] rounded-xl p-6 mt-6">
          <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Upload size={18} className="text-blue-400" /> Resource Upload
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {['Study Material', 'Company Papers', 'Video Lectures'].map((type) => (
              <div key={type} className="border-2 border-dashed border-slate-700 rounded-lg p-6 text-center hover:border-blue-500/40 transition-colors cursor-pointer">
                <Upload size={24} className="mx-auto mb-2 text-slate-500" />
                <div className="text-sm text-slate-300">{type}</div>
                <div className="text-xs text-slate-500 mt-1">Click to upload</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
