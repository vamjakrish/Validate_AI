import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ai } from '../services/api'
import toast from 'react-hot-toast'
import { Send, Bot, User, Sparkles, Trash2, Download } from 'lucide-react'

const WELCOME = `👋 Hey! I'm **Alex**, your AI Co-Founder.

I'm here to help you build, validate, and scale your startup. I have deep expertise in:
- 🎯 **Product Strategy** — PMF, roadmaps, feature prioritization
- 💰 **Fundraising** — pitch prep, investor targeting, term sheets
- 🚀 **Growth Hacking** — acquisition, retention, viral loops
- 🏗️ **Business Models** — monetization, pricing, unit economics
- 👥 **Team Building** — hiring, culture, equity splits

What are you working on? Tell me about your startup! 🚀`

export default function AIWorkspacePage() {
  const [messages, setMessages] = useState([{ role: 'assistant', content: WELCOME, id: 0 }])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef(null)

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages])

  const send = async () => {
    const text = input.trim()
    if (!text) return
    const userMsg = { role: 'user', content: text, id: Date.now() }
    setMessages(p => [...p, userMsg])
    setInput('')
    setLoading(true)
    try {
      const history = [...messages, userMsg].filter(m => m.id !== 0).map(m => ({ role: m.role, content: m.content }))
      const r = await ai.chat(history)
      setMessages(p => [...p, { role: 'assistant', content: r.data.reply, id: Date.now() + 1 }])
    } catch (e) {
      toast.error(e.response?.data?.message || 'Chat failed.')
      setMessages(p => p.filter(m => m.id !== userMsg.id))
    } finally { setLoading(false) }
  }

  const clear = () => setMessages([{ role: 'assistant', content: WELCOME, id: 0 }])

  const renderContent = (text) => {
    return text.split('\n').map((line, i) => {
      if (line.startsWith('**') && line.endsWith('**')) return <strong key={i} className="block">{line.slice(2,-2)}</strong>
      const parts = line.split(/(\*\*[^*]+\*\*)/g)
      return (
        <span key={i} className="block leading-relaxed">
          {parts.map((p, j) => p.startsWith('**') ? <strong key={j}>{p.slice(2,-2)}</strong> : p)}
        </span>
      )
    })
  }

  const starters = [
    'How do I validate my startup idea?',
    'What should my fundraising strategy be?',
    'How do I find my first 100 customers?',
    'Help me design a pricing strategy',
  ]

  return (
    <div className="flex flex-col h-full p-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl flex items-center justify-center" style={{background:'linear-gradient(135deg,#7c3aed,#4f46e5)'}}>
            <Bot size={18} className="text-white" />
          </div>
          <div>
            <h1 className="font-bold text-gray-900 text-sm">Alex – AI Co-Founder</h1>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
              <span className="text-xs text-gray-400">Online · Powered by Grok AI</span>
            </div>
          </div>
        </div>
        <button onClick={clear} className="btn-secondary text-xs">
          <Trash2 size={12} /> Clear Chat
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 bg-white rounded-2xl border border-gray-100 overflow-hidden flex flex-col" style={{minHeight:'400px'}}>
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          <AnimatePresence initial={false}>
            {messages.map(msg => (
              <motion.div key={msg.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${
                  msg.role === 'assistant'
                    ? '' : 'bg-gray-100'
                }`} style={msg.role === 'assistant' ? {background:'linear-gradient(135deg,#7c3aed,#4f46e5)'} : {}}>
                  {msg.role === 'assistant' ? <Bot size={14} className="text-white" /> : <User size={14} className="text-gray-500" />}
                </div>
                <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm ${
                  msg.role === 'user'
                    ? 'text-white rounded-tr-sm'
                    : 'bg-gray-50 text-gray-800 rounded-tl-sm'
                }`} style={msg.role === 'user' ? {background:'linear-gradient(135deg,#7c3aed,#4f46e5)'} : {}}>
                  {renderContent(msg.content)}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {loading && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-3">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{background:'linear-gradient(135deg,#7c3aed,#4f46e5)'}}>
                <Bot size={14} className="text-white" />
              </div>
              <div className="bg-gray-50 rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-2">
                <div className="flex gap-1">{[0,1,2].map(i => <div key={i} className="w-2 h-2 bg-violet-400 rounded-full animate-bounce" style={{animationDelay:`${i*0.15}s`}} />)}</div>
                <span className="text-xs text-gray-400">Alex is thinking...</span>
              </div>
            </motion.div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Starters (shown only at start) */}
        {messages.length === 1 && (
          <div className="px-4 pb-3 flex flex-wrap gap-2">
            {starters.map(s => (
              <button key={s} onClick={() => setInput(s)}
                className="text-xs px-3 py-1.5 rounded-full border border-violet-200 text-violet-600 hover:bg-violet-50 transition-colors">
                {s}
              </button>
            ))}
          </div>
        )}

        {/* Input */}
        <div className="border-t border-gray-100 p-3 flex gap-2">
          <input value={input} onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), send())}
            placeholder="Ask Alex anything about your startup..."
            className="flex-1 input-field" />
          <button onClick={send} disabled={loading || !input.trim()}
            className="btn-primary px-4 disabled:opacity-50 disabled:cursor-not-allowed">
            <Send size={15} />
          </button>
        </div>
      </div>
    </div>
  )
}
