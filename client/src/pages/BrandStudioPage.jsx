import { useState } from 'react'
import { motion } from 'framer-motion'
import { ai } from '../services/api'
import toast from 'react-hot-toast'
import { PageHeader } from '../components/ui'
import { Palette, Loader2, Sparkles } from 'lucide-react'

const PROMPT = `You are a world-class brand strategist and creative director. Create a complete brand identity for: {input}

## Brand Personality
Define 5 core personality traits with descriptions.

## Brand Voice & Tone
- Communication style
- Words to use / avoid
- Example headlines (5)
- Example social post (2)

## Color Palette
Recommend 5 colors with:
- Color name
- Hex code
- Usage (primary/secondary/accent/background/text)
- Emotion/meaning

## Typography System
- Display font: name + why
- Body font: name + why
- UI font: name + why
- Type scale recommendations

## Brand Positioning Statement
Write a crisp 2-3 sentence positioning statement.

## Tagline Options
Generate 6 tagline options with notes on each.

## Logo Concepts
Describe 3 logo concepts with style, symbolism, and usage notes.

## Brand Story
Write a 100-word brand origin story.

## Brand Do's & Don'ts
5 do's and 5 don'ts for brand consistency.

Be specific, creative, and opinionated.`

export default function BrandStudioPage() {
  const [query, setQuery] = useState('')
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)

  const run = async () => {
    if (!query.trim()) return toast.error('Describe your startup')
    setLoading(true); setResult('')
    try {
      const r = await ai.runTool({ toolId: 'brand-studio', input: query, prompt: PROMPT })
      setResult(r.data.result)
    } catch (e) { toast.error(e.response?.data?.message || 'Failed') }
    finally { setLoading(false) }
  }

  const renderMarkdown = (text) =>
    text.split('\n').map((line, i) => {
      if (line.startsWith('## ') || line.startsWith('# ')) return <h3 key={i} className="font-bold text-gray-900 mt-5 mb-2 flex items-center gap-2"><span className="w-1 h-5 rounded bg-pink-400 inline-block" />{line.replace(/^#+\s/, '')}</h3>
      if (line.startsWith('- ')) return <li key={i} className="text-sm text-gray-700 ml-4 mb-1">{line.slice(2)}</li>
      if (line.trim() === '') return <div key={i} className="h-1" />
      return <p key={i} className="text-sm text-gray-700 mb-1 leading-relaxed">{line}</p>
    })

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <PageHeader title="Brand Studio" description="Build a premium brand identity with AI" />

      <div className="card">
        <h3 className="font-semibold text-gray-900 text-sm mb-4">Create Your Brand Identity</h3>
        <textarea value={query} onChange={e => setQuery(e.target.value)} rows={3}
          placeholder="Describe your startup, target audience, and the feeling you want to convey..."
          className="input-field resize-none mb-3" />
        <button onClick={run} disabled={loading} className="btn-primary disabled:opacity-50" style={{ background: 'linear-gradient(135deg,#ec4899,#8b5cf6)' }}>
          {loading ? <><Loader2 size={14} className="animate-spin" /> Creating...</> : <><Palette size={14} /> Generate Brand Identity</>}
        </button>
      </div>

      {loading && (
        <div className="card flex flex-col items-center py-16 gap-4">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg,#ec4899,#8b5cf6)' }}>
            <Loader2 size={20} className="text-white animate-spin" />
          </div>
          <p className="font-semibold text-gray-900">Crafting your brand identity...</p>
          <p className="text-sm text-gray-400">Designing personality, voice, colors, and positioning</p>
        </div>
      )}

      {result && !loading && (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="card">
          <div className="flex items-center gap-2 mb-5 pb-4 border-b border-gray-100">
            <Palette size={16} className="text-pink-500" />
            <h3 className="font-bold text-gray-900">Brand Identity Report</h3>
          </div>
          <div className="prose-sm">{renderMarkdown(result)}</div>
        </motion.div>
      )}
    </div>
  )
}
