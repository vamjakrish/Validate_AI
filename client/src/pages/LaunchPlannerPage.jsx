import { useState } from 'react'
import { motion } from 'framer-motion'
import { ai } from '../services/api'
import toast from 'react-hot-toast'
import { PageHeader } from '../components/ui'
import { Rocket, Loader2, CheckCircle } from 'lucide-react'

const PROMPT = `You are a startup launch expert who has helped 100+ startups go from 0 to launch. Create a comprehensive launch plan for: {input}

## Pre-Launch (Weeks 1-4)
Week-by-week tasks with specific actions.

## Launch Week Playbook
Day-by-day plan for launch week with specific tasks, channels, and KPIs.

## Post-Launch (Month 1-3)
Monthly goals and strategies.

## Distribution Channels
Rank and describe top 8 channels with effort/impact scores.

## Launch Checklist
Create a 20-item checklist organized by category (product, marketing, technical, legal).

## Launch KPIs
Define 10 key metrics to track with targets for 30/60/90 days.

## Community & PR Strategy
Specific communities to post in, journalists to contact, Product Hunt strategy.

## Common Launch Mistakes
List 5 critical launch mistakes and how to avoid them.

Format it clearly with actionable, specific steps.`

export default function LaunchPlannerPage() {
  const [query, setQuery] = useState('')
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)

  const run = async () => {
    if (!query.trim()) return toast.error('Describe your startup')
    setLoading(true); setResult('')
    try {
      const r = await ai.runTool({ toolId: 'launch-planner', input: query, prompt: PROMPT })
      setResult(r.data.result)
    } catch (e) { toast.error(e.response?.data?.message || 'Failed') }
    finally { setLoading(false) }
  }

  const renderMarkdown = (text) =>
    text.split('\n').map((line, i) => {
      if (line.startsWith('## ') || line.startsWith('# ')) return <h3 key={i} className="font-bold text-gray-900 mt-5 mb-2 flex items-center gap-2"><span className="w-1 h-5 rounded bg-yellow-400 inline-block" />{line.replace(/^#+\s/, '')}</h3>
      if (line.startsWith('- ')) return <li key={i} className="text-sm text-gray-700 ml-4 mb-1 flex items-start gap-2"><CheckCircle size={12} className="text-emerald-400 mt-0.5 flex-shrink-0" />{line.slice(2)}</li>
      if (/^\d+\./.test(line)) return <p key={i} className="text-sm font-semibold text-gray-800 mb-1">{line}</p>
      if (line.trim() === '') return <div key={i} className="h-1" />
      return <p key={i} className="text-sm text-gray-700 mb-1 leading-relaxed">{line}</p>
    })

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <PageHeader title="Launch Planner" description="Your complete AI-powered startup launch roadmap" />

      <div className="card">
        <h3 className="font-semibold text-gray-900 text-sm mb-4">Plan Your Launch</h3>
        <textarea value={query} onChange={e => setQuery(e.target.value)} rows={3}
          placeholder="Describe your startup, target users, and your current stage..."
          className="input-field resize-none mb-3" />
        <button onClick={run} disabled={loading} className="btn-primary disabled:opacity-50" style={{ background: 'linear-gradient(135deg,#f59e0b,#ef4444)' }}>
          {loading ? <><Loader2 size={14} className="animate-spin" /> Planning...</> : <><Rocket size={14} /> Generate Launch Plan</>}
        </button>
      </div>

      {loading && (
        <div className="card flex flex-col items-center py-16 gap-4">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg,#f59e0b,#ef4444)' }}>
            <Loader2 size={20} className="text-white animate-spin" />
          </div>
          <p className="font-semibold text-gray-900">Building your launch plan...</p>
          <p className="text-sm text-gray-400">Creating week-by-week tasks, checklists, and KPIs</p>
        </div>
      )}

      {result && !loading && (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="card">
          <div className="flex items-center gap-2 mb-5 pb-4 border-b border-gray-100">
            <Rocket size={16} className="text-amber-500" />
            <h3 className="font-bold text-gray-900">Launch Strategy Report</h3>
          </div>
          <div className="prose-sm">{renderMarkdown(result)}</div>
        </motion.div>
      )}
    </div>
  )
}
