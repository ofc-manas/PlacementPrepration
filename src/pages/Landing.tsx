import { Link } from 'react-router-dom';
import { Shield, MapPin, Bell, Users, Phone, ArrowRight, ChevronRight, Heart, Zap, Eye } from 'lucide-react';

const features = [
  { icon: Zap, title: 'One-Tap SOS', desc: 'Press a single button to instantly alert nearby helpers and share your live location', color: '#EF4444' },
  { icon: MapPin, title: 'Live Location', desc: 'GPS tracking with real-time location sharing to responders and emergency contacts', color: '#3B82F6' },
  { icon: Users, title: 'Nearby Helpers', desc: 'Haversine-based matching finds verified helpers within your radius instantly', color: '#10B981' },
  { icon: Bell, title: 'Instant Notifications', desc: 'Push notifications, SMS alerts, and voice calls to contacts within seconds', color: '#F59E0B' },
  { icon: Eye, title: 'AI Risk Analysis', desc: 'Intelligent severity classification and fake alert detection powered by AI', color: '#8B5CF6' },
  { icon: Phone, title: 'Emergency Contacts', desc: 'Pre-configured contacts receive instant SMS with your location link', color: '#EC4899' },
];

const stats = [
  { value: '2,847', label: 'Registered Users' },
  { value: '342', label: 'Active Helpers' },
  { value: '4.2 min', label: 'Avg Response Time' },
  { value: '15,000+', label: 'Alerts Delivered' },
];

const testimonials = [
  { name: 'Dr. Kavitha Rao', role: 'Hospital Administrator', text: 'GuardianLink reduced our emergency response time by 60%. The live location feature is a lifesaver.', avatar: 'KR' },
  { name: 'Amit Sharma', role: 'College Student', text: 'My sister triggered SOS when she felt unsafe at night. A helper arrived in 3 minutes. Incredible.', avatar: 'AS' },
  { name: 'Priya Nair', role: 'Working Professional', text: 'The AI severity analysis helps prioritize real emergencies. This platform is essential for every city.', avatar: 'PN' },
];

export default function Landing() {
  return (
    <div className="min-h-screen grid-bg">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-red-500/5 via-transparent to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 relative">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-red-500/10 border border-red-500/20 rounded-full text-sm text-red-400 mb-8">
              <Shield size={14} /> Trusted by 2,800+ users across India
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight tracking-tight">
              One Tap.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-orange-400">
                Instant Help.
              </span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
              GuardianLink connects you to nearby verified helpers the moment you need help. One SOS button. Live location. Instant alerts.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/register" className="btn-primary flex items-center gap-2 text-base">
                Get Started <ArrowRight size={18} />
              </Link>
              <Link to="/login" className="btn-secondary flex items-center gap-2 text-base">
                Sign In <ChevronRight size={18} />
              </Link>
            </div>
          </div>

          {/* SOS Preview */}
          <div className="mt-16 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-red-500/20 animate-ping" style={{ animationDuration: '2s' }} />
              <div className="w-28 h-28 rounded-full bg-red-500 flex items-center justify-center text-white text-3xl font-bold shadow-2xl shadow-red-500/30">
                SOS
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-slate-800 bg-[#111827]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="text-2xl font-bold text-white">{s.value}</div>
                <div className="text-sm text-slate-400 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">How GuardianLink Protects You</h2>
          <p className="mt-4 text-slate-400 text-lg">Every second counts in an emergency</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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

      {/* How It Works */}
      <section className="bg-[#111827]/30 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-white">How It Works</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: '1', title: 'Press SOS', desc: 'One tap on the emergency button', icon: Zap },
              { step: '2', title: 'Share Location', desc: 'GPS coordinates sent instantly', icon: MapPin },
              { step: '3', title: 'Alert Helpers', desc: 'Nearby verified helpers notified', icon: Bell },
              { step: '4', title: 'Get Help', desc: 'Helpers navigate to your location', icon: Heart },
            ].map((s) => (
              <div key={s.step} className="text-center">
                <div className="w-14 h-14 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center mx-auto mb-4">
                  <s.icon size={24} className="text-red-400" />
                </div>
                <div className="text-xs text-red-400 font-semibold mb-1">STEP {s.step}</div>
                <h3 className="text-base font-semibold text-white mb-1">{s.title}</h3>
                <p className="text-sm text-slate-400">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Real Stories, Real Impact</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="glow-card bg-[#111827] rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center text-sm font-semibold text-red-400">
                  {t.avatar}
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">{t.name}</div>
                  <div className="text-xs text-slate-400">{t.role}</div>
                </div>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">"{t.text}"</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-slate-800 bg-[#111827]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Your Safety Starts Here</h2>
          <p className="text-slate-400 text-lg mb-8">Join thousands who trust GuardianLink for emergency response.</p>
          <Link to="/register" className="btn-primary inline-flex items-center gap-2 text-base">
            Create Free Account <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-[#0A0F1E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Shield size={18} className="text-red-500" />
            <span className="text-sm font-semibold text-white">GuardianLink</span>
          </div>
          <div className="text-sm text-slate-500">One Tap. Instant Help. Always There.</div>
        </div>
      </footer>
    </div>
  );
}
