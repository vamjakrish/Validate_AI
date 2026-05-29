import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Sparkles, Zap, TrendingUp, Shield, BarChart3, Wand2, ArrowRight, Star, CheckCircle, Bot, Globe } from 'lucide-react'

const features = [
  { icon: Zap, title: 'Instant AI Validation', desc: 'Get a complete startup analysis in seconds — score, SWOT, competitors, revenue forecast.', color: '#7c3aed' },
  { icon: Wand2, title: '20 AI Power Tools', desc: 'Name generator, pitch builder, market scanner, pricing strategy and 16 more.', color: '#ec4899' },
  { icon: Bot, title: 'AI Co-Founder', desc: 'Chat with Alex, your AI co-founder, for personalized startup mentoring 24/7.', color: '#06b6d4' },
  { icon: BarChart3, title: 'Market Intelligence', desc: 'Deep market research, competitor analysis, and growth opportunity scanning.', color: '#10b981' },
  { icon: TrendingUp, title: 'Revenue Modeling', desc: 'Build detailed revenue forecasts with unit economics and pricing strategy.', color: '#f59e0b' },
  { icon: Globe, title: 'Global Expansion', desc: 'Plan your international expansion with market entry strategies per region.', color: '#6366f1' },
]

const stats = [
  { value: '50K+', label: 'Startups Validated' },
  { value: '94%', label: 'Accuracy Rate' },
  { value: '20+', label: 'AI Tools' },
  { value: '< 30s', label: 'Analysis Time' },
]

const testimonials = [
  { name: 'Sarah Chen', role: 'Founder @ MedAI', text: 'ValidateAI gave me more insight in 30 seconds than 3 months of manual research. Incredible.', score: 94 },
  { name: 'James Torres', role: 'CEO @ GreenFinance', text: "The investor readiness score pinpointed exactly what I needed to fix before my Series A pitch.", score: 88 },
  { name: 'Priya Mehta', role: 'Co-founder @ EdTech+', text: 'The AI Co-Founder feature is like having a YC advisor on-demand. Absolutely game-changing.', score: 91 },
]

const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white font-sans overflow-x-hidden">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-sm border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg,#7c3aed,#4f46e5)' }}>
              <Sparkles size={15} className="text-white" />
            </div>
            <span className="font-bold text-gray-900">ValidateAI</span>
          </Link>
          <div className="hidden md:flex items-center gap-6 text-sm text-gray-600">
            <a href="#features" className="hover:text-gray-900 transition-colors">Features</a>
            <a href="#pricing" className="hover:text-gray-900 transition-colors">Pricing</a>
            <Link to="/login" className="hover:text-gray-900 transition-colors">Sign in</Link>
          </div>
          <Link to="/signup" className="btn-primary text-xs">Get Started Free →</Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-28 pb-20 px-6 relative overflow-hidden" style={{ background: 'linear-gradient(135deg,#faf5ff 0%,#ede9fe 40%,#e0e7ff 70%,#f0f9ff 100%)' }}>
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-1/4 w-64 h-64 rounded-full opacity-20 blur-3xl" style={{ background: '#7c3aed' }} />
          <div className="absolute bottom-10 right-1/4 w-80 h-80 rounded-full opacity-10 blur-3xl" style={{ background: '#4f46e5' }} />
        </div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-6 bg-white shadow-sm border border-violet-100">
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
            Powered by Grok AI (x.ai) — The Most Advanced Startup Intelligence Platform
          </motion.div>

          <motion.h1 variants={fadeUp} initial="hidden" animate="visible" transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black text-gray-900 mb-6 leading-tight tracking-tight">
            Validate Your
            <span className="gradient-text block">Startup Idea</span>
            in 30 Seconds
          </motion.h1>

          <motion.p variants={fadeUp} initial="hidden" animate="visible" transition={{ delay: 0.2 }}
            className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            AI-powered startup intelligence. Get validation scores, SWOT analysis, revenue forecasts, competitor mapping, and investor readiness — instantly.
          </motion.p>

          <motion.div variants={fadeUp} initial="hidden" animate="visible" transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/signup" className="btn-primary px-6 py-3 text-base">
              <Zap size={18} /> Start Validating Free
            </Link>
            <Link to="/login" className="btn-secondary px-6 py-3 text-base">
              Sign In <ArrowRight size={16} />
            </Link>
          </motion.div>

          <motion.p variants={fadeUp} initial="hidden" animate="visible" transition={{ delay: 0.4 }}
            className="text-xs text-gray-400 mt-4">
            Free forever · No credit card · 3 validations included
          </motion.p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-white border-y border-gray-100">
        <div className="max-w-4xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((s, i) => (
              <motion.div key={s.label} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <p className="text-3xl font-black gradient-text">{s.value}</p>
                <p className="text-sm text-gray-500 mt-1">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-6" style={{ background: '#faf9ff' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black text-gray-900 mb-3">Everything you need to<br /><span className="gradient-text">build a successful startup</span></h2>
            <p className="text-gray-500 max-w-lg mx-auto">Stop guessing. Start validating with the most comprehensive AI startup intelligence platform.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <motion.div key={f.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.07 }} className="card-hover p-6">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4" style={{ background: `${f.color}15` }}>
                  <f.icon size={22} style={{ color: f.color }} />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black text-gray-900 mb-3">Loved by <span className="gradient-text">50,000+ founders</span></h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {testimonials.map((t, i) => (
              <motion.div key={t.name} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="card">
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(5)].map((_, j) => <Star key={j} size={13} className="text-amber-400 fill-amber-400" />)}
                </div>
                <p className="text-sm text-gray-700 mb-4 leading-relaxed italic">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-bold" style={{ background: 'linear-gradient(135deg,#7c3aed,#4f46e5)' }}>
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-gray-900">{t.name}</p>
                    <p className="text-xs text-gray-400">{t.role}</p>
                  </div>
                  <span className="ml-auto text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600">{t.score}/100</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-6" style={{ background: 'linear-gradient(135deg,#faf5ff,#ede9fe)' }}>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-black text-gray-900 mb-3">Simple, transparent pricing</h2>
          <p className="text-gray-500 mb-12">Start free. Scale when you're ready.</p>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              { name: 'Free', price: '$0', period: 'forever', features: ['3 validations/month', '5 AI tool uses', 'Basic reports', 'Dashboard access'], cta: 'Start Free', primary: false },
              { name: 'Pro', price: '$29', period: '/month', features: ['Unlimited validations', 'All 20 AI tools', 'AI Co-Founder chat', 'Full reports + export', 'Priority support'], cta: 'Get Pro', primary: true },
              { name: 'Enterprise', price: '$99', period: '/month', features: ['Everything in Pro', '5 team seats', 'API access', 'White-label reports', 'Dedicated support'], cta: 'Contact Sales', primary: false },
            ].map((p, i) => (
              <motion.div key={p.name} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className={`card ${p.primary ? 'ring-2 ring-violet-500' : ''}`}>
                {p.primary && <div className="text-center mb-3 -mt-1">
                  <span className="px-3 py-1 rounded-full text-xs font-bold text-white" style={{ background: 'linear-gradient(135deg,#7c3aed,#4f46e5)' }}>Most Popular</span>
                </div>}
                <h3 className="font-bold text-gray-900 mb-1">{p.name}</h3>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-3xl font-black text-gray-900">{p.price}</span>
                  <span className="text-sm text-gray-400">{p.period}</span>
                </div>
                <ul className="space-y-2 mb-5">
                  {p.features.map(f => (
                    <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                      <CheckCircle size={13} className="text-emerald-500 flex-shrink-0" /> {f}
                    </li>
                  ))}
                </ul>
                <Link to="/signup" className={`w-full block text-center py-2.5 rounded-xl text-sm font-semibold transition-all ${p.primary ? 'btn-primary' : 'btn-secondary'}`}>
                  {p.cta}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 text-white relative overflow-hidden" style={{ background: 'linear-gradient(135deg,#7c3aed,#4f46e5)' }}>
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-10 bg-white" />
          <div className="absolute bottom-0 left-20 w-40 h-40 rounded-full opacity-5 bg-white" />
        </div>
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <h2 className="text-4xl font-black mb-4">Ready to validate your startup idea?</h2>
          <p className="text-violet-200 mb-8 text-lg">Join 50,000+ founders who've validated their ideas with ValidateAI. Start free today.</p>
          <Link to="/signup" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-violet-700 rounded-2xl font-bold text-base hover:bg-violet-50 transition-colors">
            <Zap size={18} /> Get Started Free
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 bg-gray-900 text-gray-400">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg,#7c3aed,#4f46e5)' }}>
              <Sparkles size={13} className="text-white" />
            </div>
            <span className="text-white font-bold text-sm">ValidateAI</span>
          </div>
          <p className="text-xs">© 2025 ValidateAI. AI Startup Intelligence Platform. Powered by Grok.</p>
          <div className="flex gap-4 text-xs">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
