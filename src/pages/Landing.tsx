import { Link } from 'react-router-dom';
import { Code2, FileSearch, Brain, BookOpen, ArrowRight, Star, ChevronRight } from 'lucide-react';

const features = [
  { icon: Code2, title: 'Coding Practice', desc: '500+ DSA questions across all topics with difficulty levels and real-time code editor', color: '#3B82F6' },
  { icon: FileSearch, title: 'Resume AI', desc: 'AI-powered resume analysis with skill gap detection and ATS compatibility scoring', color: '#10B981' },
  { icon: Brain, title: 'Aptitude Tracker', desc: 'Timed quizzes across Quantitative, Logical, Verbal, and Data Interpretation topics', color: '#F59E0B' },
  { icon: BookOpen, title: 'Interview Resources', desc: 'Company-wise prep guides, HR questions, and curated study material', color: '#8B5CF6' },
];

const testimonials = [
  { name: 'Priya Sharma', college: 'IIT Bombay', role: 'SDE at Amazon', text: 'PlacePrep helped me crack Amazon in my first attempt. The coding practice section is phenomenal.', avatar: 'PS' },
  { name: 'Rahul Verma', college: 'NIT Trichy', role: 'SDE at Microsoft', text: 'The resume analyzer gave me insights I never thought of. Landed my dream job at Microsoft!', avatar: 'RV' },
  { name: 'Ananya Gupta', college: 'BITS Pilani', role: 'SDE at Google', text: 'Aptitude tracker kept me consistent. The timed quizzes simulated real exam pressure perfectly.', avatar: 'AG' },
];

export default function Landing() {
  return (
    <div className="min-h-screen grid-bg">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 via-transparent to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 relative">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-500/10 border border-blue-500/20 rounded-full text-sm text-blue-400 mb-8">
              <Star size={14} /> Trusted by 1000+ students across India
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight tracking-tight">
              Crack Your<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                Dream Placement
              </span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
              The all-in-one platform for campus placement preparation. Practice coding, analyze your resume, track aptitude progress, and ace interviews.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/register" className="btn-primary flex items-center gap-2 text-base">
                Get Started <ArrowRight size={18} />
              </Link>
              <Link to="/login" className="btn-secondary flex items-center gap-2 text-base">
                Student Login <ChevronRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="border-y border-slate-800 bg-[#111827]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-16 text-center">
            <div>
              <div className="text-2xl font-bold text-white">500+</div>
              <div className="text-sm text-slate-400">DSA Questions</div>
            </div>
            <div className="hidden sm:block w-px h-10 bg-slate-700" />
            <div>
              <div className="text-2xl font-bold text-white">AI-Powered</div>
              <div className="text-sm text-slate-400">Resume Analysis</div>
            </div>
            <div className="hidden sm:block w-px h-10 bg-slate-700" />
            <div>
              <div className="text-2xl font-bold text-white">1000+</div>
              <div className="text-sm text-slate-400">Students</div>
            </div>
            <div className="hidden sm:block w-px h-10 bg-slate-700" />
            <div>
              <div className="text-2xl font-bold text-white">20+</div>
              <div className="text-sm text-slate-400">Aptitude Topics</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Everything You Need to Succeed</h2>
          <p className="mt-4 text-slate-400 text-lg">One platform, complete placement preparation</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => (
            <div key={f.title} className="glow-card bg-[#111827] rounded-xl p-6 group">
              <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4" style={{ backgroundColor: f.color + '15' }}>
                <f.icon size={24} style={{ color: f.color }} />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{f.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-[#111827]/30 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-white">Students Love PlacePrep</h2>
            <p className="mt-4 text-slate-400 text-lg">Hear from those who cracked their dream placements</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="glow-card bg-[#111827] rounded-xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-sm font-semibold text-blue-400">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">{t.name}</div>
                    <div className="text-xs text-slate-400">{t.college}</div>
                  </div>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed mb-3">"{t.text}"</p>
                <div className="text-xs text-emerald-400 font-medium">{t.role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Ready to Start Your Journey?</h2>
        <p className="text-slate-400 text-lg mb-8">Join thousands of students preparing smarter, not harder.</p>
        <Link to="/register" className="btn-primary inline-flex items-center gap-2 text-base">
          Get Started Free <ArrowRight size={18} />
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-[#0A0F1E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Code2 size={18} className="text-blue-500" />
            <span className="text-sm font-semibold text-white">PlacePrep</span>
          </div>
          <div className="text-sm text-slate-500">Built for campus placement aspirants</div>
        </div>
      </footer>
    </div>
  );
}
