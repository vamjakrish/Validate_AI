import { useState } from 'react'
import { motion } from 'framer-motion'
import { ai } from '../services/api'
import toast from 'react-hot-toast'
import { PageHeader } from '../components/ui'
import { TrendingUp, Loader2, Sparkles, Search, Globe, BarChart3 } from 'lucide-react'

const sectors = ['AI/ML', 'FinTech', 'HealthTech', 'EdTech', 'SaaS', 'E-Commerce', 'CleanTech', 'Web3', 'Gaming', 'PropTech']

const MARKET_PROMPT = `You are a market research analyst. Provide a comprehensive market research report for: {input}

Include:
## Market Overview
- Current market size and growth rate
- Key market segments
- Geographic breakdown

## Trends & Opportunities
- Top 5 emerging trends
- Market gaps and white spaces
- Technology disruptions

## Market Dynamics
- Key growth drivers
- Market barriers
- Regulatory landscape

## Competitive Landscape
- Market concentration (fragmented/consolidated)
- Key players overview
- M&A activity

## Investment Activity
- Recent funding in the space
- Investor interest level
- Valuation multiples

## Conclusion & Opportunity Score
- Overall opportunity rating (1-10)
- Best entry strategies
- 3-year market forecast

Be specific with numbers, percentages, and data points.`

export default function MarketResearchPage() {
  const [query, setQuery] = useState('')
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)
  const [selected, setSelected] = useState('')

  const run = async (q) => {
    const input = q || query
    if (!input.trim()) return toast.error('Enter a market or industry to research')
    setLoading(true); setResult('')
    try {
      const r = await ai.runTool({ toolId: 'market-research', input, prompt: MARKET_PROMPT })
      setResult(r.data.result)
    } catch (e) { toast.error(e.response?.data?.message || 'Research failed') }
    finally { setLoading(false) }
  }

  const renderMarkdown = (text) => {
    const lines = text.split('\n')
    return lines.map((line, i) => {
      if (line.startsWith('## ')) return <h3 key={i} className="font-bold text-gray-900 text-base mt-5 mb-2 flex items-center gap-2"><span className="w-1 h-5 rounded bg-violet-500 inline-block" />{line.slice(3)}</h3>
      if (line.startsWith('- ')) return <li key={i} className="text-sm text-gray-700 ml-4 mb-1 flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full bg-violet-400 mt-2 flex-shrink-0" />{line.slice(2)}</li>
      if (line.trim() === '') return <div key={i} className="h-1" />
      return <p key={i} className="text-sm text-gray-700 mb-1 leading-relaxed">{line}</p>
    })
  }

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <PageHeader title="Market Research" description="AI-powered deep market analysis for any industry or sector" />

      {/* Search */}
      <div className="card">
        <h3 className="font-semibold text-gray-900 text-sm mb-4">Research a Market</h3>
        <div className="flex gap-3">
          <div className="relative flex-1">
            <input value={query} onChange={e => setQuery(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && run()}
              placeholder="e.g. AI-powered healthcare diagnostics market 2024"
              className="input-field pl-10" />
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          </div>
          <button onClick={() => run()} disabled={loading} className="btn-primary disabled:opacity-50">
            {loading ? <Loader2 size={15} className="animate-spin" /> : <Sparkles size={15} />}
            {loading ? 'Researching...' : 'Research'}
          </button>
        </div>

        {/* Quick sectors */}
        <div className="flex flex-wrap gap-2 mt-4">
          {sectors.map(s => (
            <button key={s} onClick={() => { setQuery(s); run(s) }}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                selected === s ? 'border-violet-500 bg-violet-50 text-violet-700' : 'border-gray-200 text-gray-600 hover:border-violet-300'
              }`}>
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      {loading && (
        <div className="card flex flex-col items-center justify-center py-16 gap-4">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg,#7c3aed,#4f46e5)' }}>
            <Loader2 size={20} className="text-white animate-spin" />
          </div>
          <div className="text-center">
            <p className="font-semibold text-gray-900">Researching market...</p>
            <p className="text-sm text-gray-400 mt-1">Grok AI is analyzing market data, trends, and opportunities</p>
          </div>
        </div>
      )}

      {result && !loading && (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="card">
          <div className="flex items-center gap-2 mb-5 pb-4 border-b border-gray-100">
            <Globe size={16} className="text-violet-600" />
            <h3 className="font-bold text-gray-900">Market Research Report</h3>
            <span className="badge ml-auto" style={{ background: '#7c3aed18', color: '#7c3aed' }}>Powered by Grok</span>
          </div>
          <div className="prose-sm">{renderMarkdown(result)}</div>
        </motion.div>
      )}

      {!result && !loading && (
        <div className="card">
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { icon: TrendingUp, title: 'Market Trends', desc: 'Discover emerging trends and market shifts', color: '#7c3aed' },
              { icon: BarChart3, title: 'Market Size', desc: 'Get TAM, SAM, SOM estimates instantly', color: '#10b981' },
              { icon: Globe, title: 'Global View', desc: 'Analyze markets across geographies', color: '#f59e0b' },
            ].map(item => (
              <div key={item.title} className="p-4 rounded-xl text-center" style={{ background: `${item.color}08` }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-3" style={{ background: `${item.color}15` }}>
                  <item.icon size={18} style={{ color: item.color }} />
                </div>
                <p className="font-semibold text-sm text-gray-900">{item.title}</p>
                <p className="text-xs text-gray-500 mt-1">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
