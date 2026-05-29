import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { reports as reportsAPI } from '../services/api'
import toast from 'react-hot-toast'
import { Zap, Loader2, ChevronRight, ChevronLeft, Sparkles, CheckCircle } from 'lucide-react'

const industries = ['SaaS/Software','FinTech','HealthTech','EdTech','E-Commerce','AI/ML','CleanTech','Web3/Crypto','Gaming','PropTech','AgriTech','FoodTech','Marketplace','Consumer App','B2B Services','Other']
const models = ['Subscription (SaaS)','Marketplace','Freemium','Pay-per-use','E-Commerce','Enterprise Sales','Ad-Based','Other']
const budgets = ['< $10K','$10K – $50K','$50K – $200K','$200K – $1M','$1M+','Seeking Funding']

const steps = ['Basics','Details','Context','Review']

export default function ValidatePage() {
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    startupName:'', idea:'', industry:'', targetAudience:'',
    businessModel:'', budget:'', additionalContext:''
  })

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }))

  const canNext = () => {
    if (step === 0) return form.startupName.trim() && form.idea.trim()
    if (step === 1) return form.industry
    return true
  }

  const submit = async () => {
    setLoading(true)
    const tid = toast.loading('Grok AI is analyzing your startup... ⏳')
    try {
      const r = await reportsAPI.validate(form)
      toast.dismiss(tid)
      toast.success('Validation complete!')
      navigate(`/report/${r.data.report._id}`)
    } catch (e) {
      toast.dismiss(tid)
      toast.error(e.response?.data?.message || 'Validation failed. Check your Grok API key.')
    } finally { setLoading(false) }
  }

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <div className="mb-6">
        <h1 className="text-xl font-bold text-gray-900 mb-1">Validate Your Startup Idea</h1>
        <p className="text-sm text-gray-500">Get a comprehensive AI-powered analysis powered by Grok</p>
      </div>

      {/* Progress */}
      <div className="flex items-center gap-2 mb-8">
        {steps.map((s, i) => (
          <div key={s} className="flex items-center gap-2 flex-1">
            <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
              i < step ? 'text-white' : i === step ? 'text-white' : 'bg-gray-100 text-gray-400'
            }`} style={i <= step ? {background:'linear-gradient(135deg,#7c3aed,#4f46e5)'} : {}}>
              {i < step ? <CheckCircle size={14} /> : i + 1}
            </div>
            <span className={`text-xs font-medium hidden sm:block ${i === step ? 'text-violet-700' : 'text-gray-400'}`}>{s}</span>
            {i < steps.length - 1 && <div className={`flex-1 h-0.5 rounded ${i < step ? 'bg-violet-500' : 'bg-gray-100'}`} />}
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
          className="card space-y-5">

          {step === 0 && <>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2 uppercase tracking-wide">Startup Name *</label>
              <input value={form.startupName} onChange={e => set('startupName', e.target.value)}
                placeholder="e.g. LaunchPad AI" className="input-field" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2 uppercase tracking-wide">Startup Idea *</label>
              <textarea value={form.idea} onChange={e => set('idea', e.target.value)}
                rows={5} placeholder="Describe your startup idea in detail. What problem does it solve? Who is it for? How does it work?"
                className="input-field resize-none" />
              <p className="text-xs text-gray-400 mt-1">{form.idea.length}/500 characters. More detail = better analysis.</p>
            </div>
          </>}

          {step === 1 && <>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2 uppercase tracking-wide">Industry *</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {industries.map(ind => (
                  <button key={ind} onClick={() => set('industry', ind)}
                    className={`px-3 py-2.5 rounded-xl text-xs font-medium border transition-all ${
                      form.industry === ind ? 'border-violet-500 text-violet-700 bg-violet-50' : 'border-gray-100 text-gray-600 hover:border-gray-200'
                    }`}>
                    {ind}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2 uppercase tracking-wide">Business Model</label>
              <div className="grid grid-cols-2 gap-2">
                {models.map(m => (
                  <button key={m} onClick={() => set('businessModel', m)}
                    className={`px-3 py-2.5 rounded-xl text-xs font-medium border transition-all ${
                      form.businessModel === m ? 'border-violet-500 text-violet-700 bg-violet-50' : 'border-gray-100 text-gray-600 hover:border-gray-200'
                    }`}>
                    {m}
                  </button>
                ))}
              </div>
            </div>
          </>}

          {step === 2 && <>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2 uppercase tracking-wide">Target Audience</label>
              <input value={form.targetAudience} onChange={e => set('targetAudience', e.target.value)}
                placeholder="e.g. Small business owners aged 25-45 in the US" className="input-field" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2 uppercase tracking-wide">Budget / Funding Stage</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {budgets.map(b => (
                  <button key={b} onClick={() => set('budget', b)}
                    className={`px-3 py-2 rounded-xl text-xs font-medium border transition-all ${
                      form.budget === b ? 'border-violet-500 text-violet-700 bg-violet-50' : 'border-gray-100 text-gray-600 hover:border-gray-200'
                    }`}>
                    {b}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2 uppercase tracking-wide">Additional Context</label>
              <textarea value={form.additionalContext} onChange={e => set('additionalContext', e.target.value)}
                rows={3} placeholder="Any unique insights, existing traction, technology used, or context that would help the AI analysis..."
                className="input-field resize-none" />
            </div>
          </>}

          {step === 3 && <>
            <div className="space-y-3">
              <h3 className="font-semibold text-gray-900">Review Your Details</h3>
              {[
                ['Startup Name', form.startupName],
                ['Idea', form.idea],
                ['Industry', form.industry],
                ['Business Model', form.businessModel],
                ['Target Audience', form.targetAudience],
                ['Budget', form.budget],
              ].filter(([, v]) => v).map(([k, v]) => (
                <div key={k} className="flex gap-3 p-3 bg-gray-50 rounded-xl">
                  <span className="text-xs font-semibold text-gray-400 w-32 flex-shrink-0 uppercase tracking-wide">{k}</span>
                  <span className="text-sm text-gray-800 flex-1">{v}</span>
                </div>
              ))}
            </div>
            <div className="p-4 rounded-xl" style={{background:'linear-gradient(135deg,#faf5ff,#ede9fe)'}}>
              <div className="flex items-start gap-3">
                <Sparkles size={16} className="text-violet-600 mt-0.5 flex-shrink-0" />
                <p className="text-xs text-violet-700">Grok AI will analyze your idea and generate a comprehensive report including startup score, SWOT, market analysis, competitor landscape, revenue projections, and funding probability.</p>
              </div>
            </div>
          </>}
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <div className="flex justify-between mt-6">
        <button onClick={() => setStep(p => p - 1)} disabled={step === 0}
          className="btn-secondary disabled:opacity-30">
          <ChevronLeft size={16} /> Back
        </button>
        {step < steps.length - 1 ? (
          <button onClick={() => setStep(p => p + 1)} disabled={!canNext()} className="btn-primary disabled:opacity-40">
            Next <ChevronRight size={16} />
          </button>
        ) : (
          <button onClick={submit} disabled={loading} className="btn-primary disabled:opacity-50">
            {loading ? <><Loader2 size={16} className="animate-spin" /> Analyzing...</> : <><Zap size={16} /> Validate with AI</>}
          </button>
        )}
      </div>
    </div>
  )
}
