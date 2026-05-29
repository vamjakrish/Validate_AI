import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ai } from '../services/api'
import toast from 'react-hot-toast'
import { X, Loader2, Copy, Check, Sparkles } from 'lucide-react'
import { PageHeader } from '../components/ui'

const tools = [
  { id:'name-gen', emoji:'🚀', title:'Startup Name Generator', desc:'Generate catchy, memorable startup names', color:'#7c3aed', prompt:'Generate 10 unique, creative, and memorable startup names for: {input}\n\nFor each name provide:\n- The name\n- Why it works\n- Domain availability tip\n- Brand potential score (1-10)\n\nMake them catchy, modern, and memorable.' },
  { id:'tagline', emoji:'🎯', title:'Tagline Generator', desc:'Craft powerful taglines that convert', color:'#ec4899', prompt:'Create 8 powerful, memorable taglines for this startup/product: {input}\n\nFor each tagline:\n- The tagline itself\n- The emotion it evokes\n- Best use case (homepage, ads, pitch)\n\nMake them punchy, benefit-focused, and memorable.' },
  { id:'market-scan', emoji:'📊', title:'Market Opportunity Scanner', desc:'Discover untapped market opportunities', color:'#6366f1', prompt:'Analyze the market opportunity for: {input}\n\nProvide:\n1. Market size (TAM, SAM, SOM)\n2. Top 5 market gaps\n3. Ideal customer segments\n4. Market maturity assessment\n5. Entry timing recommendation\n6. Growth trajectory forecast\n\nBe specific with numbers and percentages.' },
  { id:'success-pred', emoji:'🔥', title:'Startup Success Predictor', desc:'AI-powered success probability analysis', color:'#ef4444', prompt:'Predict the success probability for this startup: {input}\n\nAnalyze:\n1. Overall success probability (%)\n2. Key success factors (top 5)\n3. Critical risk factors (top 5)\n4. Recommended pivots\n5. Benchmark against similar startups\n6. Timeline to profitability estimate\n\nBe brutally honest and data-driven.' },
  { id:'competitor', emoji:'⚔️', title:'Competitor Intelligence', desc:'Deep-dive competitor analysis', color:'#f59e0b', prompt:'Perform competitor intelligence analysis for: {input}\n\nInclude:\n1. Top 5 direct competitors (with details)\n2. Top 3 indirect competitors\n3. Competitive advantages to exploit\n4. Competitor weaknesses\n5. Differentiation strategies\n6. Blue ocean opportunities\n7. Positioning map analysis' },
  { id:'revenue', emoji:'💰', title:'Revenue Model Designer', desc:'Design optimal revenue streams', color:'#10b981', prompt:'Design a comprehensive revenue model for: {input}\n\nInclude:\n1. Top 3 recommended revenue models\n2. Pricing strategy for each\n3. Revenue projections (Y1, Y2, Y3)\n4. Key revenue drivers\n5. Unit economics (CAC, LTV, payback)\n6. Monetization timeline\n7. Revenue diversification strategies' },
  { id:'bmc', emoji:'🧠', title:'Business Model Canvas', desc:'Complete BMC generation', color:'#8b5cf6', prompt:'Generate a complete Business Model Canvas for: {input}\n\nAll 9 sections:\n1. Customer Segments\n2. Value Propositions\n3. Channels\n4. Customer Relationships\n5. Revenue Streams\n6. Key Resources\n7. Key Activities\n8. Key Partnerships\n9. Cost Structure\n\nBe specific and actionable.' },
  { id:'gtm', emoji:'📈', title:'Go-To-Market Planner', desc:'Strategic GTM plan in minutes', color:'#06b6d4', prompt:'Create a detailed go-to-market plan for: {input}\n\nInclude:\n1. GTM strategy (land-and-expand, top-down, bottom-up)\n2. Target customer profile\n3. Distribution channels (ranked by priority)\n4. 90-day launch plan\n5. Key partnerships needed\n6. Marketing budget allocation\n7. Success metrics & KPIs\n8. First 100 customers playbook' },
  { id:'brand', emoji:'🎨', title:'Brand Identity Generator', desc:'Build a complete brand identity', color:'#f97316', prompt:'Create a complete brand identity for: {input}\n\nInclude:\n1. Brand personality (5 traits)\n2. Brand voice & tone guide\n3. Color palette recommendations (with hex codes)\n4. Typography recommendations\n5. Brand story framework\n6. Brand positioning statement\n7. Visual identity concepts\n8. Brand do\'s and don\'ts' },
  { id:'pitch', emoji:'📑', title:'Investor Pitch Builder', desc:'Craft a compelling investor pitch', color:'#7c3aed', prompt:'Build a compelling investor pitch deck outline for: {input}\n\nCreate 12-slide deck:\n1. Cover/Hook\n2. Problem\n3. Solution\n4. Market Size\n5. Product/Demo\n6. Business Model\n7. Traction\n8. Competitive Advantage\n9. Go-to-Market\n10. Team\n11. Financials\n12. Ask & Use of Funds\n\nFor each slide: key message, data points, visual suggestions.' },
  { id:'expansion', emoji:'🌍', title:'Global Expansion Advisor', desc:'Plan your international growth', color:'#10b981', prompt:'Create a global expansion strategy for: {input}\n\nInclude:\n1. Top 5 target markets (ranked)\n2. Market entry strategy per region\n3. Localization requirements\n4. Regulatory considerations\n5. Partnership opportunities\n6. Expansion timeline\n7. Investment required\n8. Revenue potential per market' },
  { id:'unicorn', emoji:'🦄', title:'Unicorn Potential Analyzer', desc:'Assess your billion-dollar potential', color:'#7c3aed', prompt:'Analyze the unicorn potential for: {input}\n\nAssess:\n1. Unicorn probability score (0-100)\n2. Key unicorn indicators present\n3. Missing unicorn characteristics\n4. Network effects potential\n5. Scalability ceiling\n6. Market dominance pathway\n7. Comparable unicorn startups\n8. Time to unicorn estimate' },
  { id:'funding', emoji:'💵', title:'Funding Probability Predictor', desc:'Predict your funding chances', color:'#f59e0b', prompt:'Predict funding probability for: {input}\n\nAnalyze:\n1. Overall funding probability (%)\n2. Most suitable funding stage\n3. Ideal investors/VCs to approach\n4. Pre-money valuation estimate\n5. Due diligence readiness score\n6. 5 things investors will love\n7. 5 red flags to address\n8. Pitch preparation checklist' },
  { id:'viral', emoji:'📈', title:'Viral Growth Calculator', desc:'Engineer viral loops and growth', color:'#ec4899', prompt:'Design a viral growth strategy for: {input}\n\nInclude:\n1. Viral coefficient estimate\n2. Viral loop design (step by step)\n3. Referral program mechanics\n4. Network effects strategy\n5. Content virality tactics\n6. Product-led growth opportunities\n7. K-factor optimization tips\n8. Growth experiments to run (ranked by impact)' },
  { id:'saturation', emoji:'⚠️', title:'Market Saturation Detector', desc:'Detect market saturation risks', color:'#ef4444', prompt:'Analyze market saturation for: {input}\n\nAssess:\n1. Saturation level (0-100%)\n2. Number of active competitors\n3. Market consolidation trends\n4. Differentiation opportunities\n5. Underserved niches\n6. Market exit indicators\n7. White space analysis\n8. Recommendation: enter/avoid/pivot' },
  { id:'risk', emoji:'🛡', title:'Startup Risk Assessment', desc:'Identify and mitigate key risks', color:'#6366f1', prompt:'Perform comprehensive risk assessment for: {input}\n\nAnalyze:\n1. Top 10 risks (scored by probability × impact)\n2. Market risks\n3. Execution risks\n4. Financial risks\n5. Technical risks\n6. Regulatory risks\n7. Mitigation strategies for each\n8. Risk monitoring framework' },
  { id:'marketing', emoji:'📢', title:'Marketing Campaign Generator', desc:'Generate high-converting campaigns', color:'#f97316', prompt:'Create a comprehensive marketing campaign for: {input}\n\nInclude:\n1. Campaign theme & concept\n2. Target audience personas (3)\n3. Channel strategy (paid, organic, social)\n4. Content calendar (30 days)\n5. Ad copy examples (5)\n6. Email sequences\n7. Budget allocation\n8. KPIs & tracking setup' },
  { id:'pricing', emoji:'💲', title:'Pricing Strategy Generator', desc:'Optimize your pricing for growth', color:'#10b981', prompt:'Design optimal pricing strategy for: {input}\n\nInclude:\n1. Recommended pricing model\n2. Price point recommendations\n3. Tier structure (if SaaS)\n4. Psychological pricing tactics\n5. Competitive price positioning\n6. Price sensitivity analysis\n7. Freemium vs paid analysis\n8. Annual vs monthly incentives' },
  { id:'domain', emoji:'🌐', title:'Domain Suggestions Generator', desc:'Find the perfect domain name', color:'#06b6d4', prompt:'Generate domain name suggestions for: {input}\n\nProvide:\n1. 10 .com domain suggestions\n2. 5 creative TLD options (.io, .ai, .co, .app)\n3. Availability assessment tips\n4. Brand-domain fit score for each\n5. Naming conventions used\n6. Alternative spellings\n7. Domain investment value estimate\n\nFocus on short, memorable, and brandable options.' },
  { id:'model-gen', emoji:'🏗', title:'Business Model Generator', desc:'Generate innovative business models', color:'#8b5cf6', prompt:'Generate innovative business model options for: {input}\n\nCreate 5 business model variations:\nFor each:\n1. Model name & type\n2. Revenue mechanism\n3. Value chain\n4. Key assumptions\n5. Pros & cons\n6. Similar successful companies\n7. Implementation roadmap\n8. Viability score (1-10)' },
]

export default function AIToolsPage() {
  const [selected, setSelected] = useState(null)
  const [input, setInput] = useState('')
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)
  const [search, setSearch] = useState('')

  const filtered = tools.filter(t =>
    t.title.toLowerCase().includes(search.toLowerCase()) ||
    t.desc.toLowerCase().includes(search.toLowerCase())
  )

  const run = async () => {
    if (!input.trim()) return toast.error('Please enter your input')
    setLoading(true); setResult('')
    try {
      const r = await ai.runTool({ toolId: selected.id, input, prompt: selected.prompt })
      setResult(r.data.result)
    } catch (e) {
      toast.error(e.response?.data?.message || 'Tool failed. Check your API key.')
    } finally { setLoading(false) }
  }

  const copy = () => {
    navigator.clipboard.writeText(result)
    setCopied(true); setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <PageHeader title="AI Tools" description="20 AI-powered tools to build, validate, and scale your startup" badge="20 Tools" />

      {/* Search */}
      <div className="relative mb-6">
        <input value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Search tools..." className="input-field pl-10 max-w-sm" />
        <Sparkles size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {filtered.map((tool, i) => (
          <motion.button key={tool.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.03 }}
            onClick={() => { setSelected(tool); setInput(''); setResult('') }}
            className="card text-left hover:shadow-card-hover transition-all duration-200 hover:-translate-y-1 group">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl mb-3" style={{background:`${tool.color}15`}}>
              {tool.emoji}
            </div>
            <h3 className="font-semibold text-gray-900 text-sm mb-1 group-hover:text-violet-700 transition-colors">{tool.title}</h3>
            <p className="text-xs text-gray-400 leading-relaxed">{tool.desc}</p>
            <div className="mt-3 flex items-center gap-1 text-xs font-semibold" style={{color:tool.color}}>
              Run Tool →
            </div>
          </motion.button>
        ))}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-4"
            onClick={(e) => e.target === e.currentTarget && setSelected(null)}>
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
              {/* Header */}
              <div className="flex items-center gap-3 p-5 border-b border-gray-100">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl" style={{background:`${selected.color}15`}}>
                  {selected.emoji}
                </div>
                <div className="flex-1">
                  <h2 className="font-bold text-gray-900">{selected.title}</h2>
                  <p className="text-xs text-gray-400">{selected.desc}</p>
                </div>
                <button onClick={() => setSelected(null)} className="p-2 rounded-xl hover:bg-gray-100 text-gray-400">
                  <X size={18} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-5 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-2 uppercase tracking-wide">
                    Describe your startup / idea
                  </label>
                  <textarea value={input} onChange={e => setInput(e.target.value)}
                    rows={4} placeholder="E.g. An AI-powered fitness app that creates personalized workout plans for busy professionals..."
                    className="input-field resize-none" />
                </div>

                <button onClick={run} disabled={loading || !input.trim()} className="btn-primary w-full justify-center py-3 disabled:opacity-50 disabled:cursor-not-allowed">
                  {loading ? <><Loader2 size={16} className="animate-spin" /> Generating...</> : <><Sparkles size={16} /> Generate with Grok AI</>}
                </button>

                {result && (
                  <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="relative">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">AI Response</span>
                      <button onClick={copy} className="flex items-center gap-1 text-xs text-gray-400 hover:text-gray-700 transition-colors">
                        {copied ? <><Check size={12} /> Copied</> : <><Copy size={12} /> Copy</>}
                      </button>
                    </div>
                    <div className="bg-gray-50 rounded-xl p-4 text-sm text-gray-700 whitespace-pre-wrap leading-relaxed">
                      {result}
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
