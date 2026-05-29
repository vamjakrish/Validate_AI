import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import { reports as reportsAPI } from '../services/api'
import { StatCard, ScoreRing, Skeleton, EmptyState } from '../components/ui'
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, AreaChart, Area
} from 'recharts'
import {
  Zap, FileText, TrendingUp, DollarSign, ArrowRight,
  Sparkles, Clock, Star, Wand2, BarChart3, CheckCircle
} from 'lucide-react'

const weeklyData = [
  { day: 'Mon', validations: 2, score: 72 },
  { day: 'Tue', validations: 5, score: 78 },
  { day: 'Wed', validations: 3, score: 65 },
  { day: 'Thu', validations: 8, score: 84 },
  { day: 'Fri', validations: 6, score: 79 },
  { day: 'Sat', validations: 4, score: 88 },
  { day: 'Sun', validations: 7, score: 91 },
]

const quickActions = [
  { label: 'Validate Idea', icon: Zap, to: '/validate', color: '#7c3aed', desc: 'Get AI-powered analysis' },
  { label: 'AI Tools', icon: Wand2, to: '/ai-tools', color: '#ec4899', desc: '20 startup tools' },
  { label: 'Market Research', icon: TrendingUp, to: '/market-research', color: '#10b981', desc: 'Explore market trends' },
  { label: 'Revenue Center', icon: DollarSign, to: '/revenue-center', color: '#f59e0b', desc: 'Model your revenue' },
]

const tips = [
  'Validate your idea early—most startups fail due to lack of market need.',
  'Build an MVP before seeking funding to demonstrate traction.',
  'Focus on a niche market first, then expand—depth beats breadth early on.',
  'Your first 10 customers will teach you more than any market research.',
]

const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.07 } } }
const item = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }

export default function DashboardPage() {
  const { user } = useAuth()
  const [recentReports, setRecentReports] = useState([])
  const [loading, setLoading] = useState(true)
  const [tip] = useState(tips[Math.floor(Math.random() * tips.length)])

  useEffect(() => {
    reportsAPI.getAll().then(r => setRecentReports(r.data.reports?.slice(0, 5) || [])).catch(() => {}).finally(() => setLoading(false))
  }, [])

  const avgScore = recentReports.length
    ? Math.round(recentReports.reduce((a, r) => a + (r.validationScore || 0), 0) / recentReports.length)
    : 0

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Welcome */}
      <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl p-6 text-white relative overflow-hidden" style={{ background: 'linear-gradient(135deg,#7c3aed 0%,#4f46e5 60%,#2563eb 100%)' }}>
        <div className="absolute -top-6 -right-6 w-32 h-32 rounded-full opacity-10 bg-white" />
        <div className="absolute -bottom-8 right-20 w-48 h-48 rounded-full opacity-5 bg-white" />
        <div className="flex items-center justify-between relative z-10">
          <div>
            <p className="text-violet-200 text-sm mb-1">Welcome back 👋</p>
            <h2 className="text-2xl font-bold">{user?.name?.split(' ')[0] || 'Founder'}</h2>
            <p className="text-violet-200 text-sm mt-1 max-w-sm">{tip}</p>
          </div>
          <div className="hidden sm:flex items-center gap-4">
            <ScoreRing score={avgScore || 74} size={76} color="#a78bfa" label="Avg Score" />
            <div className="text-right">
              <p className="text-violet-200 text-xs">Total Validations</p>
              <p className="text-3xl font-bold">{recentReports.length || user?.validationsUsed || 0}</p>
              <Link to="/validate" className="mt-2 inline-flex items-center gap-1 text-xs bg-white/20 hover:bg-white/30 px-3 py-1.5 rounded-lg transition-colors">
                New <ArrowRight size={11} />
              </Link>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stats */}
      <motion.div variants={stagger} initial="hidden" animate="visible" className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <motion.div variants={item}><StatCard icon={FileText} label="Total Validations" value={user?.validationsUsed || recentReports.length} change={12} color="#7c3aed" /></motion.div>
        <motion.div variants={item}><StatCard icon={Star} label="Avg Startup Score" value={avgScore || 74} suffix="/100" color="#f59e0b" /></motion.div>
        <motion.div variants={item}><StatCard icon={TrendingUp} label="Market Demand" value={81} suffix="%" change={5} color="#10b981" /></motion.div>
        <motion.div variants={item}><StatCard icon={Zap} label="AI Usage" value={user?.aiUsage || 0} change={8} color="#ec4899" /></motion.div>
      </motion.div>

      {/* Charts + Quick Actions */}
      <div className="grid lg:grid-cols-3 gap-4">
        {/* Weekly Chart */}
        <div className="card lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-gray-900 text-sm">Weekly Validation Trend</h3>
              <p className="text-xs text-gray-400">Validations this week</p>
            </div>
            <span className="badge" style={{background:'#7c3aed18',color:'#7c3aed'}}>This Week</span>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={weeklyData}>
              <defs>
                <linearGradient id="grad1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#7c3aed" stopOpacity={0.2} />
                  <stop offset="100%" stopColor="#7c3aed" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 10, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', fontSize: 12 }} />
              <Area type="monotone" dataKey="validations" stroke="#7c3aed" strokeWidth={2.5} fill="url(#grad1)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Quick Actions */}
        <div className="card">
          <h3 className="font-semibold text-gray-900 text-sm mb-4">Quick Actions</h3>
          <div className="space-y-2">
            {quickActions.map(a => (
              <Link key={a.to} to={a.to} className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors group">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{background:`${a.color}15`}}>
                  <a.icon size={16} style={{color:a.color}} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-900">{a.label}</p>
                  <p className="text-xs text-gray-400">{a.desc}</p>
                </div>
                <ArrowRight size={14} className="text-gray-300 group-hover:text-gray-500 transition-colors" />
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Validations */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-semibold text-gray-900 text-sm">Recent Validations</h3>
            <p className="text-xs text-gray-400">Your latest startup analyses</p>
          </div>
          <Link to="/reports" className="text-xs text-violet-600 hover:text-violet-700 font-semibold flex items-center gap-1">
            View all <ArrowRight size={12} />
          </Link>
        </div>
        {loading ? (
          <div className="space-y-3">{[...Array(3)].map((_, i) => <Skeleton key={i} className="h-16" />)}</div>
        ) : recentReports.length === 0 ? (
          <EmptyState icon={FileText} title="No validations yet" description="Validate your first startup idea to see results here."
            action={<Link to="/validate" className="btn-primary text-xs">Start Validating</Link>} />
        ) : (
          <div className="divide-y divide-gray-50">
            {recentReports.map((r) => (
              <Link key={r._id} to={`/report/${r._id}`} className="flex items-center gap-4 py-3 hover:bg-gray-50 -mx-2 px-2 rounded-xl transition-colors">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white text-xs font-bold flex-shrink-0" style={{background:'linear-gradient(135deg,#7c3aed,#4f46e5)'}}>
                  {r.startupName?.[0]?.toUpperCase() || 'S'}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-900 truncate">{r.startupName}</p>
                  <p className="text-xs text-gray-400">{r.industry} · {new Date(r.createdAt).toLocaleDateString()}</p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="text-right">
                    <p className="text-sm font-bold" style={{color: r.validationScore >= 70 ? '#10b981' : r.validationScore >= 50 ? '#f59e0b' : '#ef4444'}}>
                      {r.validationScore}/100
                    </p>
                    <p className="text-xs text-gray-400">Score</p>
                  </div>
                  <CheckCircle size={14} className="text-emerald-500" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* AI Insight Banner */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
        className="rounded-2xl p-5 flex items-center gap-4" style={{background:'linear-gradient(135deg,#faf5ff,#ede9fe)'}}>
        <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0" style={{background:'linear-gradient(135deg,#7c3aed,#4f46e5)'}}>
          <Sparkles size={20} className="text-white" />
        </div>
        <div className="flex-1">
          <p className="font-semibold text-gray-900 text-sm">Unlock AI Co-Founder</p>
          <p className="text-xs text-gray-500">Chat with your AI co-founder for personalized startup advice, strategy, and mentorship.</p>
        </div>
        <Link to="/ai-workspace" className="btn-primary text-xs flex-shrink-0">Try Now</Link>
      </motion.div>
    </div>
  )
}
