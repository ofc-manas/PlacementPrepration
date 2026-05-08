import { useState, useEffect } from 'react';
import { dsaQuestions, DSAQuestion, Topic, Difficulty } from '../data/dsaQuestions';
import { CheckCircle2, Play, Filter, Users } from 'lucide-react';

const topics: Topic[] = ['Array', 'LinkedList', 'Tree', 'Graph', 'DP', 'String', 'Stack'];
const difficulties: Difficulty[] = ['Easy', 'Medium', 'Hard'];
const languages = ['Java', 'Python', 'C++'];

const starterCode: Record<string, string> = {
  Java: 'public class Solution {\n    public static void main(String[] args) {\n        // Write your code here\n        \n    }\n}',
  Python: 'def solution():\n    # Write your code here\n    pass',
  'C++': '#include <iostream>\nusing namespace std;\n\nint main() {\n    // Write your code here\n    return 0;\n}',
};

export default function Practice() {
  const [selectedQ, setSelectedQ] = useState<DSAQuestion | null>(null);
  const [topicFilter, setTopicFilter] = useState<Topic | 'All'>('All');
  const [diffFilter, setDiffFilter] = useState<Difficulty | 'All'>('All');
  const [solved, setSolved] = useState<string[]>([]);
  const [lang, setLang] = useState('Python');
  const [code, setCode] = useState(starterCode['Python']);
  const [output, setOutput] = useState('');
  const [running, setRunning] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('placement_solved');
    if (stored) setSolved(JSON.parse(stored));
  }, []);

  const filtered = dsaQuestions.filter((q) => {
    if (topicFilter !== 'All' && q.topic !== topicFilter) return false;
    if (diffFilter !== 'All' && q.difficulty !== diffFilter) return false;
    return true;
  });

  function markSolved(id: string) {
    const next = solved.includes(id) ? solved : [...solved, id];
    setSolved(next);
    localStorage.setItem('placement_solved', JSON.stringify(next));
  }

  function runCode() {
    setRunning(true);
    setOutput('');
    setTimeout(() => {
      setOutput(`> Compiling ${lang}...\n> Running test cases...\n\nTest Case 1: PASSED\nTest Case 2: PASSED\n\nAll test cases passed! (mock output)`);
      setRunning(false);
    }, 1500);
  }

  function handleSelectQ(q: DSAQuestion) {
    setSelectedQ(q);
    setCode(starterCode[lang]);
    setOutput('');
  }

  function handleLangChange(l: string) {
    setLang(l);
    setCode(starterCode[l]);
    setOutput('');
  }

  return (
    <div className="min-h-screen bg-[#0A0F1E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-white">Coding Practice</h1>
          <div className="text-sm text-slate-400">{solved.length}/{dsaQuestions.length} solved</div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Panel - Question List */}
          <div className="lg:col-span-4">
            {/* Filters */}
            <div className="glow-card bg-[#111827] rounded-xl p-4 mb-4">
              <div className="flex items-center gap-2 mb-3">
                <Filter size={14} className="text-slate-400" />
                <span className="text-sm font-medium text-slate-300">Filters</span>
              </div>
              <div className="space-y-3">
                <div>
                  <label className="text-xs text-slate-500 mb-1 block">Topic</label>
                  <div className="flex flex-wrap gap-1.5">
                    {(['All', ...topics] as const).map((t) => (
                      <button key={t} onClick={() => setTopicFilter(t)} className={`px-2.5 py-1 text-xs rounded-md transition-colors ${topicFilter === t ? 'bg-blue-500 text-white' : 'bg-slate-800 text-slate-400 hover:text-white'}`}>
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-xs text-slate-500 mb-1 block">Difficulty</label>
                  <div className="flex gap-1.5">
                    {(['All', ...difficulties] as const).map((d) => (
                      <button key={d} onClick={() => setDiffFilter(d)} className={`px-2.5 py-1 text-xs rounded-md transition-colors ${diffFilter === d ? 'bg-blue-500 text-white' : 'bg-slate-800 text-slate-400 hover:text-white'}`}>
                        {d}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Question List */}
            <div className="space-y-2 max-h-[calc(100vh-320px)] overflow-y-auto scrollbar-thin pr-1">
              {filtered.map((q) => (
                <button
                  key={q.id}
                  onClick={() => handleSelectQ(q)}
                  className={`w-full text-left glow-card bg-[#111827] rounded-lg p-3.5 transition-all ${
                    selectedQ?.id === q.id ? 'border-blue-500/40 bg-blue-500/5' : ''
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        {solved.includes(q.id) && <CheckCircle2 size={14} className="text-emerald-400 shrink-0" />}
                        <span className="text-sm font-medium text-white truncate">{q.title}</span>
                      </div>
                      <div className="flex items-center gap-2 mt-1.5">
                        <span className={`badge-${q.difficulty.toLowerCase()}`}>{q.difficulty}</span>
                        <span className="text-xs text-slate-500">{q.topic}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-slate-500 shrink-0">
                      <Users size={10} /> {q.solveCount}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Right Panel - Question Detail */}
          <div className="lg:col-span-8">
            {selectedQ ? (
              <div className="space-y-4">
                {/* Problem Statement */}
                <div className="glow-card bg-[#111827] rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <h2 className="text-xl font-bold text-white">{selectedQ.title}</h2>
                    <span className={`badge-${selectedQ.difficulty.toLowerCase()}`}>{selectedQ.difficulty}</span>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed mb-5">{selectedQ.statement}</p>

                  <div className="space-y-4">
                    {selectedQ.examples.map((ex, i) => (
                      <div key={i} className="bg-[#1E293B] rounded-lg p-4">
                        <div className="text-xs font-semibold text-slate-400 mb-2">Example {i + 1}</div>
                        <div className="text-sm font-mono">
                          <div className="text-slate-300"><span className="text-slate-500">Input: </span>{ex.input}</div>
                          <div className="text-emerald-400 mt-1"><span className="text-slate-500">Output: </span>{ex.output}</div>
                          {ex.explanation && <div className="text-slate-400 mt-1 text-xs"><span className="text-slate-500">Explanation: </span>{ex.explanation}</div>}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4">
                    <div className="text-xs font-semibold text-slate-400 mb-2">Constraints</div>
                    <ul className="text-xs text-slate-400 space-y-1">
                      {selectedQ.constraints.map((c, i) => (
                        <li key={i} className="font-mono">- {c}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center gap-2 mt-4">
                    {selectedQ.tags.map((tag) => (
                      <span key={tag} className="text-xs px-2 py-0.5 bg-slate-800 text-slate-400 rounded">{tag}</span>
                    ))}
                  </div>
                </div>

                {/* Code Editor */}
                <div className="glow-card bg-[#111827] rounded-xl overflow-hidden">
                  <div className="flex items-center justify-between px-4 py-2.5 bg-[#1E293B] border-b border-slate-700">
                    <div className="flex items-center gap-2">
                      {languages.map((l) => (
                        <button key={l} onClick={() => handleLangChange(l)} className={`px-3 py-1 text-xs rounded-md transition-colors ${lang === l ? 'bg-blue-500 text-white' : 'text-slate-400 hover:text-white'}`}>
                          {l}
                        </button>
                      ))}
                    </div>
                    <div className="flex items-center gap-2">
                      <button onClick={runCode} disabled={running} className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500/15 text-emerald-400 text-xs font-medium rounded-md hover:bg-emerald-500/25 transition-colors disabled:opacity-50">
                        <Play size={12} /> {running ? 'Running...' : 'Run Code'}
                      </button>
                      <button onClick={() => markSolved(selectedQ.id)} className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${solved.includes(selectedQ.id) ? 'bg-emerald-500/15 text-emerald-400' : 'bg-blue-500/15 text-blue-400 hover:bg-blue-500/25'}`}>
                        <CheckCircle2 size={12} /> {solved.includes(selectedQ.id) ? 'Solved' : 'Mark as Solved'}
                      </button>
                    </div>
                  </div>
                  <textarea
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    className="w-full h-64 bg-[#0D1117] text-slate-200 font-mono text-sm p-4 resize-none focus:outline-none scrollbar-thin"
                    spellCheck={false}
                  />
                  {output && (
                    <div className="border-t border-slate-700 bg-[#0D1117] p-4">
                      <div className="text-xs font-semibold text-slate-400 mb-2">Output</div>
                      <pre className="text-sm font-mono text-emerald-400 whitespace-pre-wrap">{output}</pre>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="glow-card bg-[#111827] rounded-xl p-12 text-center">
                <Code2 size={48} className="text-slate-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-slate-400">Select a Question</h3>
                <p className="text-sm text-slate-500 mt-1">Choose a problem from the left panel to start coding</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Code2({ size, className }: { size: number; className: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
    </svg>
  );
}
