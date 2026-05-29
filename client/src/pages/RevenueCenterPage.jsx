import { useState } from 'react'
import { motion } from 'framer-motion'
import { ai } from '../services/api'
import toast from 'react-hot-toast'
import { PageHeader } from '../components/ui'
import { DollarSign, Loader2, Sparkles, TrendingUp } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const PROMPT = `You are a revenue strategy expert and financial modeler. Create a comprehensive revenue model for: {input}

## Revenue Model Recommendation
- Primary revenue model with rationale
- Secondary revenue streams
- Revenue mix strategy

## Pricing Strategy
- Recommended pricing tiers (with specific price points)
- Psychological pricing tactics
- Annual vs monthly discount structure
- Enterprise pricing approach

## Financial Projections
Provide realistic projections:
- Month 6: $X MRR (X customers)
- Year 1: $X ARR (X customers, $X ACV)
- Year 2: $X ARR (X% growth)
- Year 3: $X ARR (path to $10M ARR)

## Unit Economics
- Customer Acquisition Cost (CAC): $X
- Lifetime Value (LTV): $X
- LTV:CAC ratio: X:1
- Payback period: X months
- Gross margin target: X%

## Revenue Optimization Tactics
List 5 specific tactics to increase revenue fast.

## Key Revenue Milestones
- First $1K MRR: How to get there
- First $10K MRR: Strategy
- First $100K MRR: Strategy
- $1M ARR: Path

Be specific with dollar amounts, percentages, and timelines.`

export default function RevenueCenterPage() {
  const [query, setQuery] = useState('')
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)

  const run = async () => {
    if (!query.trim()) return toast.error('Describe your startup')
    setLoading(true); setResult('')
    try {
      const r = await ai.runTool({ toolId: 'revenue-center', input: query, prompt: PROMPT })
      setResult(r.data.result)
    } catch (e) { toast.error(e.response?.data?.message || 'Analysis failed') }
    finally { setLoading(false) }
  }

  const renderMarkdown = (text) =>
    text.split('\n').map((line, i) => {
      if (line.startsWith('## ')) return <h3 key={i} className="font-bold text-gray-900 mt-5 mb-2 flex items-center gap-2"><span className="w-1 h-5 rounded bg-green-500 inline-block" />{line.slice(3)}</h3>
      if (line.startsWith('- ')) return <li key={i} className="text-sm text-gray-700 ml-4 mb-1">{line.slice(2)}</li>
      if (line.trim() === '') return <div key={i} className="h-1" />
      return <p key={i} className="text-sm text-gray-700 mb-1 leading-relaxed">{line}</p>
    })

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <PageHeader title="Revenue Center" description="Model, forecast, and optimize your startup's revenue" />

      <div className="card">
        <h3 className="font-semibold text-gray-900 text-sm mb-4">Build Your Revenue Model</h3>
        <textarea value={query} onChange={e => setQuery(e.target.value)} rows={3}
          placeholder="Describe your startup, e.g. 'B2B SaaS for HR teams to automate onboarding, targeting mid-market companies'"
          className="input-field resize-none mb-3" />
        <button onClick={run} disabled={loading} className="btn-primary disabled:opacity-50">
          {loading ? <><Loader2 size={14} className="animate-spin" /> Modeling...</> : <><DollarSign size={14} /> Generate Revenue Model</>}
        </button>
      </div>

      {loading && (
        <div className="card flex flex-col items-center py-16 gap-4">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg,#10b981,#059669)' }}>
            <Loader2 size={20} className="text-white animate-spin" />
          </div>
          <p className="font-semibold text-gray-900">Building revenue model...</p>
          <p className="text-sm text-gray-400">Calculating projections, pricing, and unit economics</p>
        </div>
      )}

      {result && !loading && (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="card">
          <div className="flex items-center gap-2 mb-5 pb-4 border-b border-gray-100">
            <TrendingUp size={16} className="text-emerald-500" />
            <h3 className="font-bold text-gray-900">Revenue Intelligence Report</h3>
            <span className="badge ml-auto" style={{ background: '#10b98118', color: '#10b981' }}>Grok AI</span>
          </div>
          <div className="prose-sm">{renderMarkdown(result)}</div>
        </motion.div>
      )}
    </div>
  )
}
