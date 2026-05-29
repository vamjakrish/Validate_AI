import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { reports as reportsAPI } from '../services/api'
import { ScoreRing, Skeleton } from '../components/ui'
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, AreaChart, Area
} from 'recharts'
import { ArrowLeft, Download, Share2, CheckCircle, AlertTriangle, TrendingUp, Users, DollarSign, Zap } from 'lucide-react'

const fmt = (n) => n >= 1000000 ? `$${(n/1000000).toFixed(1)}M` : n >= 1000 ? `$${(n/1000).toFixed(0)}K` : `$${n}`

export default function ReportPage() {
  const { id } = useParams()
  const [report, setReport] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    reportsAPI.getOne(id).then(r => setReport(r.data.report)).catch(() => setError('Report not found.')).finally(() => setLoading(false))
  }, [id])

  if (loading) return <div className="p-6 space-y-4">{[...Array(5)].map((_, i) => <Skeleton key={i} className="h-32" />)}</div>
  if (error) return <div className="p-6 text-center text-gray-500">{error}</div>
  if (!report) return null

  const ai = report.aiAnalysis || {}
  const scores = ai.scores || {}

  const radarData = [
    { metric: 'PMF', score: scores.productMarketFit || 0 },
    { metric: 'Market Demand', score: scores.marketDemand || 0 },
    { metric: 'Investor Ready', score: scores.investorReadiness || 0 },
    { metric: 'Revenue', score: scores.revenuePotential || 0 },
    { metric: 'Scalability', score: scores.scalabilityScore || 0 },
    { metric: 'Innovation', score: scores.innovationScore || 0 },
    { metric: 'Growth', score: scores.growthPotential || 0 },
  ]

  const revenueData = [
    { year: 'Year 1', revenue: ai.revenuePrediction?.year1 || 0 },
    { year: 'Year 2', revenue: ai.revenuePrediction?.year2 || 0 },
    { year: 'Year 3', revenue: ai.revenuePrediction?.year3 || 0 },
  ]

  const scoreColor = (s) => s >= 70 ? '#10b981' : s >= 50 ? '#f59e0b' : '#ef4444'

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link to="/reports" className="p-2 rounded-xl hover:bg-gray-100 text-gray-400 transition-colors">
            <ArrowLeft size={18} />
          </Link>
          <div>
            <h1 className="text-xl font-bold text-gray-900">{report.startupName}</h1>
            <p className="text-sm text-gray-400">{report.industry} · {new Date(report.createdAt).toLocaleDateString('en-US', { year:'numeric', month:'long', day:'numeric' })}</p>
          </div>
        </div>
        <button className="btn-secondary text-xs">
          <Download size={13} /> Export PDF
        </button>
      </div>

      {/* Hero scores */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="card">
        <div className="text-center mb-6">
          <h2 className="font-bold text-gray-900 mb-1">Validation Report</h2>
          <p className="text-sm text-gray-500 max-w-xl mx-auto">{ai.summary}</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 justify-items-center">
          <ScoreRing score={report.validationScore || 0} size={90} color="#7c3aed" label="Overall Score" />
          <ScoreRing score={ai.investorReadinessScore || scores.investorReadiness || 0} size={90} color="#4f46e5" label="Investor Ready" />
          <ScoreRing score={ai.fundingProbability || 0} size={90} color="#10b981" label="Funding Chance" />
          <ScoreRing score={ai.unicornPotential || 0} size={90} color="#f59e0b" label="Unicorn Potential" />
        </div>
        <div className="flex flex-wrap gap-3 justify-center mt-5">
          {[['Funding Stage', ai.fundingStage, '#7c3aed'], ['Valuation', ai.valuation, '#10b981'], ['Pricing', ai.pricingStrategy, '#f59e0b']].map(([k,v,c]) => v && (
            <div key={k} className="px-4 py-2 rounded-xl text-xs font-semibold" style={{background:`${c}12`, color:c}}>
              {k}: {v}
            </div>
          ))}
        </div>
      </motion.div>

      {/* Charts row */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="card">
          <h3 className="font-semibold text-gray-900 text-sm mb-4">Performance Radar</h3>
          <ResponsiveContainer width="100%" height={220}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#e9d5ff" />
              <PolarAngleAxis dataKey="metric" tick={{ fontSize: 10, fill: '#6b7280' }} />
              <Radar dataKey="score" stroke="#7c3aed" fill="#7c3aed" fillOpacity={0.15} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <h3 className="font-semibold text-gray-900 text-sm mb-4">Revenue Forecast</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="year" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} tickFormatter={v => fmt(v)} />
              <Tooltip formatter={v => fmt(v)} contentStyle={{ borderRadius: 10, border: 'none', fontSize: 12 }} />
              <Bar dataKey="revenue" fill="url(#barGrad)" radius={[6,6,0,0]} />
              <defs>
                <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#7c3aed" />
                  <stop offset="100%" stopColor="#4f46e5" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* SWOT */}
      <div className="card">
        <h3 className="font-semibold text-gray-900 text-sm mb-4">SWOT Analysis</h3>
        <div className="grid sm:grid-cols-2 gap-3">
          {[
            ['Strengths', ai.swot?.strengths, '#10b981', '💪'],
            ['Weaknesses', ai.swot?.weaknesses, '#ef4444', '⚠️'],
            ['Opportunities', ai.swot?.opportunities, '#7c3aed', '🚀'],
            ['Threats', ai.swot?.threats, '#f59e0b', '⚡'],
          ].map(([label, items, color, emoji]) => (
            <div key={label} className="rounded-xl p-4" style={{background:`${color}08`, border:`1px solid ${color}20`}}>
              <h4 className="font-semibold text-xs uppercase tracking-wide mb-3 flex items-center gap-1.5" style={{color}}>
                <span>{emoji}</span> {label}
              </h4>
              <ul className="space-y-1.5">
                {(items || []).map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-gray-700">
                    <span className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0" style={{background:color}} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Competitors */}
      {ai.competitors?.length > 0 && (
        <div className="card">
          <h3 className="font-semibold text-gray-900 text-sm mb-4">Competitor Landscape</h3>
          <div className="space-y-3">
            {ai.competitors.map((c, i) => (
              <div key={i} className="flex items-start gap-4 p-3 bg-gray-50 rounded-xl">
                <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-sm font-bold text-gray-500 flex-shrink-0 shadow-sm">
                  {c.name?.[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-semibold text-sm text-gray-900">{c.name}</p>
                    <span className={`badge text-xs ${c.threat === 'High' ? 'bg-red-50 text-red-500' : c.threat === 'Medium' ? 'bg-amber-50 text-amber-600' : 'bg-emerald-50 text-emerald-600'}`}>
                      {c.threat} Threat
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mb-1">{c.description}</p>
                  <p className="text-xs text-violet-600 font-medium">✓ {c.differentiator}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Market Size */}
      {ai.marketSize && (
        <div className="card">
          <h3 className="font-semibold text-gray-900 text-sm mb-4">Market Opportunity</h3>
          <div className="grid grid-cols-3 gap-4">
            {[['TAM', ai.marketSize.tam, '#7c3aed'], ['SAM', ai.marketSize.sam, '#4f46e5'], ['SOM', ai.marketSize.som, '#10b981']].map(([k,v,c]) => (
              <div key={k} className="text-center p-4 rounded-xl" style={{background:`${c}10`}}>
                <p className="text-xs text-gray-500 mb-1">{k}</p>
                <p className="font-bold text-gray-900 text-sm">{v}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Roadmap */}
      {ai.roadmap?.length > 0 && (
        <div className="card">
          <h3 className="font-semibold text-gray-900 text-sm mb-4">Execution Roadmap</h3>
          <div className="space-y-4">
            {ai.roadmap.map((phase, i) => (
              <div key={i} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0" style={{background:'linear-gradient(135deg,#7c3aed,#4f46e5)'}}>
                    {i+1}
                  </div>
                  {i < ai.roadmap.length - 1 && <div className="w-0.5 flex-1 bg-gray-100 mt-2" />}
                </div>
                <div className="flex-1 pb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <p className="font-semibold text-sm text-gray-900">{phase.phase}</p>
                    <span className="badge bg-violet-50 text-violet-600 text-xs">{phase.duration}</span>
                  </div>
                  <ul className="space-y-1">
                    {phase.milestones?.map((m, j) => (
                      <li key={j} className="flex items-center gap-2 text-xs text-gray-600">
                        <CheckCircle size={11} className="text-emerald-400 flex-shrink-0" /> {m}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recommendations */}
      {ai.recommendations?.length > 0 && (
        <div className="card">
          <h3 className="font-semibold text-gray-900 text-sm mb-4">AI Recommendations</h3>
          <div className="space-y-2">
            {ai.recommendations.map((r, i) => (
              <div key={i} className="flex items-start gap-3 p-3 bg-violet-50 rounded-xl">
                <div className="w-5 h-5 rounded-full bg-violet-600 text-white flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">{i+1}</div>
                <p className="text-sm text-gray-700">{r}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
