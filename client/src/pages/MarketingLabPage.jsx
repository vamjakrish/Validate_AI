import { useState } from 'react'
import { motion } from 'framer-motion'
import { ai } from '../services/api'
import toast from 'react-hot-toast'
import { PageHeader } from '../components/ui'
import { Megaphone, Loader2, Sparkles } from 'lucide-react'

const campaigns = [
  { id: 'launch', label: '🚀 Product Launch', prompt: 'Create a complete product launch marketing campaign for: {input}\n\nInclude: launch strategy, pre-launch buzz tactics, launch day plan, post-launch retention, channel strategy (content, social, email, PR, paid), 30/60/90 day plan, KPIs, and budget allocation.' },
  { id: 'growth', label: '📈 Growth Hacking', prompt: 'Design aggressive growth hacking strategies for: {input}\n\nInclude: top 10 growth hacks ranked by impact/effort, viral loops, referral mechanics, content flywheels, SEO quick wins, community building, influencer partnerships, and 30-day sprint plan.' },
  { id: 'b2b', label: '🏢 B2B Outreach', prompt: 'Create a B2B outreach and demand generation campaign for: {input}\n\nInclude: ICP definition, LinkedIn strategy, cold email sequences (3 emails), content marketing plan, webinar strategy, partnership approach, and SDR playbook.' },
  { id: 'social', label: '📱 Social Media', prompt: 'Build a comprehensive social media marketing strategy for: {input}\n\nInclude: platform prioritization, content calendar (30 days), post templates (5 examples), hashtag strategy, engagement tactics, influencer collaboration plan, and growth metrics.' },
]

const RENDER = (text) =>
  text.split('\n').map((line, i) => {
    if (line.startsWith('## ') || line.startsWith('# ')) return <h3 key={i} className="font-bold text-gray-900 mt-5 mb-2 flex items-center gap-2"><span className="w-1 h-5 rounded bg-orange-400 inline-block" />{line.replace(/^#+\s/, '')}</h3>
    if (line.startsWith('- ')) return <li key={i} className="text-sm text-gray-700 ml-4 mb-1">{line.slice(2)}</li>
    if (/^\d+\./.test(line)) return <li key={i} className="text-sm text-gray-700 ml-4 mb-1 list-decimal">{line.replace(/^\d+\.\s/, '')}</li>
    if (line.trim() === '') return <div key={i} className="h-1" />
    return <p key={i} className="text-sm text-gray-700 mb-1 leading-relaxed">{line}</p>
  })

export default function MarketingLabPage() {
  const [query, setQuery] = useState('')
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)
  const [activeCampaign, setActiveCampaign] = useState(campaigns[0])

  const run = async () => {
    if (!query.trim()) return toast.error('Describe your startup')
    setLoading(true); setResult('')
    try {
      const r = await ai.runTool({ toolId: activeCampaign.id, input: query, prompt: activeCampaign.prompt })
      setResult(r.data.result)
    } catch (e) { toast.error(e.response?.data?.message || 'Failed') }
    finally { setLoading(false) }
  }

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <PageHeader title="Marketing Lab" description="AI-generated marketing campaigns and growth strategies" />

      <div className="card">
        <h3 className="font-semibold text-gray-900 text-sm mb-4">Choose Campaign Type</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
          {campaigns.map(c => (
            <button key={c.id} onClick={() => setActiveCampaign(c)}
              className={`p-3 rounded-xl text-xs font-medium border transition-all text-center ${
                activeCampaign.id === c.id ? 'border-orange-400 bg-orange-50 text-orange-700' : 'border-gray-100 text-gray-600 hover:border-gray-200'
              }`}>
              {c.label}
            </button>
          ))}
        </div>

        <textarea value={query} onChange={e => setQuery(e.target.value)} rows={3}
          placeholder="Describe your startup, product, or service..."
          className="input-field resize-none mb-3" />
        <button onClick={run} disabled={loading} className="btn-primary disabled:opacity-50" style={{ background: 'linear-gradient(135deg,#f97316,#ef4444)' }}>
          {loading ? <><Loader2 size={14} className="animate-spin" /> Generating...</> : <><Megaphone size={14} /> Generate Campaign</>}
        </button>
      </div>

      {loading && (
        <div className="card flex flex-col items-center py-16 gap-4">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg,#f97316,#ef4444)' }}>
            <Loader2 size={20} className="text-white animate-spin" />
          </div>
          <p className="font-semibold text-gray-900">Building your campaign...</p>
          <p className="text-sm text-gray-400">Creating strategies, content ideas, and growth tactics</p>
        </div>
      )}

      {result && !loading && (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="card">
          <div className="flex items-center gap-2 mb-5 pb-4 border-b border-gray-100">
            <Megaphone size={16} className="text-orange-500" />
            <h3 className="font-bold text-gray-900">{activeCampaign.label} — Strategy Report</h3>
          </div>
          <div className="prose-sm">{RENDER(result)}</div>
        </motion.div>
      )}
    </div>
  )
}
