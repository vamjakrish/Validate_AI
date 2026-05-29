import { useState } from 'react'
import { motion } from 'framer-motion'
import { ai } from '../services/api'
import toast from 'react-hot-toast'
import { PageHeader } from '../components/ui'
import { Swords, Loader2, Sparkles, Search } from 'lucide-react'

const PROMPT = `You are a competitive intelligence expert. Perform a deep competitor analysis for: {input}

## Direct Competitors
List 5 direct competitors with:
- Company name & founding year
- Funding raised
- Key differentiators
- Weaknesses
- Threat level (High/Medium/Low)

## Indirect Competitors
List 3 indirect competitors with brief descriptions.

## Competitive Advantages to Build
List 5 specific advantages your startup can build over these competitors.

## Market Positioning Map
Describe where each competitor sits on:
- Price (Low/Mid/High)
- Features (Basic/Advanced)
- Target (SMB/Enterprise/Consumer)

## Blue Ocean Opportunities
List 3 untapped spaces where there is minimal competition.

## Competitive Strategy Recommendation
Give a specific recommended competitive strategy (differentiation, cost leadership, niche focus, etc.) with rationale.

Be specific with company names, data points, and actionable insights.`

export default function CompetitorHubPage() {
  const [query, setQuery] = useState('')
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)

  const run = async () => {
    if (!query.trim()) return toast.error('Describe your startup or industry')
    setLoading(true); setResult('')
    try {
      const r = await ai.runTool({ toolId: 'competitor-hub', input: query, prompt: PROMPT })
      setResult(r.data.result)
    } catch (e) { toast.error(e.response?.data?.message || 'Analysis failed') }
    finally { setLoading(false) }
  }

  const renderMarkdown = (text) =>
    text.split('\n').map((line, i) => {
      if (line.startsWith('## ')) return <h3 key={i} className="font-bold text-gray-900 mt-5 mb-2 flex items-center gap-2"><span className="w-1 h-5 rounded bg-red-500 inline-block" />{line.slice(3)}</h3>
      if (line.startsWith('- ')) return <li key={i} className="text-sm text-gray-700 ml-4 mb-1">{line.slice(2)}</li>
      if (line.trim() === '') return <div key={i} className="h-1" />
      return <p key={i} className="text-sm text-gray-700 mb-1 leading-relaxed">{line}</p>
    })

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <PageHeader title="Competitor Hub" description="Deep competitive intelligence powered by Grok AI" />

      <div className="card">
        <h3 className="font-semibold text-gray-900 text-sm mb-4">Analyze Your Competition</h3>
        <textarea value={query} onChange={e => setQuery(e.target.value)} rows={3}
          placeholder="Describe your startup, e.g. 'AI-powered legal document review SaaS for law firms'"
          className="input-field resize-none mb-3" />
        <button onClick={run} disabled={loading} className="btn-primary disabled:opacity-50">
          {loading ? <><Loader2 size={14} className="animate-spin" /> Analyzing...</> : <><Swords size={14} /> Run Competitor Analysis</>}
        </button>
      </div>

      {loading && (
        <div className="card flex flex-col items-center py-16 gap-4">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg,#ef4444,#f97316)' }}>
            <Loader2 size={20} className="text-white animate-spin" />
          </div>
          <p className="font-semibold text-gray-900">Mapping the competitive landscape...</p>
          <p className="text-sm text-gray-400">Grok AI is discovering and analyzing your competitors</p>
        </div>
      )}

      {result && !loading && (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="card">
          <div className="flex items-center gap-2 mb-5 pb-4 border-b border-gray-100">
            <Swords size={16} className="text-red-500" />
            <h3 className="font-bold text-gray-900">Competitor Intelligence Report</h3>
          </div>
          <div className="prose-sm">{renderMarkdown(result)}</div>
        </motion.div>
      )}
    </div>
  )
}
