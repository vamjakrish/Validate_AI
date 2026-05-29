import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { reports as reportsAPI } from '../services/api'
import { StatCard, Skeleton } from '../components/ui'
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell
} from 'recharts'
import { BarChart3, TrendingUp, Zap, Star, FileText, Activity } from 'lucide-react'

const COLORS = ['#7c3aed', '#4f46e5', '#10b981', '#f59e0b', '#ec4899']

export default function AnalyticsPage() {
  const [reports, setReports] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    reportsAPI.getAll().then(r => setReports(r.data.reports || [])).catch(() => {}).finally(() => setLoading(false))
  }, [])

  const avgScore = reports.length ? Math.round(reports.reduce((a, r) => a + (r.validationScore || 0), 0) / reports.length) : 0
  const highScoreCount = reports.filter(r => r.validationScore >= 70).length

  // Group by industry
  const byIndustry = reports.reduce((acc, r) => {
    acc[r.industry] = (acc[r.industry] || 0) + 1
    return acc
  }, {})
  const industryData = Object.entries(byIndustry).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value).slice(0, 5)

  // Score distribution
  const scoreDist = [
    { range: '0-30', count: reports.filter(r => r.validationScore < 30).length },
    { range: '30-50', count: reports.filter(r => r.validationScore >= 30 && r.validationScore < 50).length },
    { range: '50-70', count: reports.filter(r => r.validationScore >= 50 && r.validationScore < 70).length },
    { range: '70-85', count: reports.filter(r => r.validationScore >= 70 && r.validationScore < 85).length },
    { range: '85-100', count: reports.filter(r => r.validationScore >= 85).length },
  ]

  // Monthly trend (last 7 reports)
  const trend = reports.slice(0, 7).reverse().map((r, i) => ({
    label: `#${i + 1}`,
    score: r.validationScore || 0,
    name: r.startupName,
  }))

  if (loading) return <div className="p-6 space-y-4">{[...Array(4)].map((_, i) => <Skeleton key={i} className="h-32" />)}</div>

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-xl font-bold text-gray-900 mb-1">Analytics</h1>
        <p className="text-sm text-gray-500">Insights across all your startup validations</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard icon={FileText} label="Total Validations" value={reports.length} color="#7c3aed" />
        <StatCard icon={Star} label="Average Score" value={avgScore} suffix="/100" color="#f59e0b" />
        <StatCard icon={TrendingUp} label="High Scores (70+)" value={highScoreCount} color="#10b981" />
        <StatCard icon={Activity} label="Industries Covered" value={Object.keys(byIndustry).length} color="#ec4899" />
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-4">
        {/* Score Trend */}
        <div className="card">
          <h3 className="font-semibold text-gray-900 text-sm mb-4">Validation Score Trend</h3>
          {trend.length === 0 ? (
            <div className="h-44 flex items-center justify-center text-sm text-gray-400">No data yet. Start validating!</div>
          ) : (
            <ResponsiveContainer width="100%" height={180}>
              <LineChart data={trend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: 10, border: 'none', fontSize: 12 }} formatter={(v, _, p) => [v, p.payload.name]} />
                <Line type="monotone" dataKey="score" stroke="#7c3aed" strokeWidth={2.5} dot={{ fill: '#7c3aed', r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Score Distribution */}
        <div className="card">
          <h3 className="font-semibold text-gray-900 text-sm mb-4">Score Distribution</h3>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={scoreDist}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="range" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} allowDecimals={false} />
              <Tooltip contentStyle={{ borderRadius: 10, border: 'none', fontSize: 12 }} />
              <Bar dataKey="count" fill="#7c3aed" radius={[6, 6, 0, 0]} opacity={0.85} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Industry Breakdown */}
        {industryData.length > 0 && (
          <div className="card">
            <h3 className="font-semibold text-gray-900 text-sm mb-4">Top Industries</h3>
            <div className="flex gap-6 items-center">
              <ResponsiveContainer width={140} height={140}>
                <PieChart>
                  <Pie data={industryData} cx="50%" cy="50%" innerRadius={35} outerRadius={60} dataKey="value" paddingAngle={3}>
                    {industryData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="flex-1 space-y-2">
                {industryData.map((d, i) => (
                  <div key={d.name} className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: COLORS[i % COLORS.length] }} />
                    <span className="text-xs text-gray-600 flex-1 truncate">{d.name}</span>
                    <span className="text-xs font-semibold text-gray-900">{d.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Recent performance */}
        <div className="card">
          <h3 className="font-semibold text-gray-900 text-sm mb-4">Performance Summary</h3>
          <div className="space-y-3">
            {[
              ['Highest Score', reports.reduce((a, r) => Math.max(a, r.validationScore || 0), 0), '#10b981'],
              ['Lowest Score', reports.reduce((a, r) => Math.min(a, r.validationScore || 100), 100), '#ef4444'],
              ['Average Score', avgScore, '#7c3aed'],
              ['Success Rate (70+)', reports.length ? `${Math.round((highScoreCount / reports.length) * 100)}%` : '0%', '#f59e0b'],
            ].map(([label, value, color]) => (
              <div key={label} className="flex items-center justify-between p-2.5 bg-gray-50 rounded-xl">
                <span className="text-sm text-gray-600">{label}</span>
                <span className="font-bold text-sm" style={{ color }}>{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
