import axios from 'axios'
import NodeCache from 'node-cache'

const cache = new NodeCache({ stdTTL: 300 }) // 5-min cache

const GROK_BASE_URL = 'https://api.groq.com/openai/v1'
const GROK_MODEL = process.env.GROK_MODEL || 'llama-3.3-70b-versatile'

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

const callGrok = async (messages, options = {}, retries = 3) => {
  const apiKey = process.env.GROK_API_KEY
  if (!apiKey) throw new Error('GROK_API_KEY is not configured')

  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const response = await axios.post(
        `${GROK_BASE_URL}/chat/completions`,
        {
          model: GROK_MODEL,
          messages,
          temperature: options.temperature ?? 0.7,
          max_tokens: options.max_tokens ?? 2000,
        },
        {
          headers: {
            Authorization: `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
          },
          timeout: 60000,
        }
      )
      return response.data.choices[0].message.content.trim()
    } catch (err) {
      console.log('========== GROQ ERROR ==========')
      console.log('Status:', err.response?.status)
      console.log('Data:', JSON.stringify(err.response?.data, null, 2))
      console.log('================================')

      if (attempt === retries) throw err

      const isRateLimit = err.response?.status === 429
      await sleep(isRateLimit ? 2000 * attempt : 1000 * attempt)
    }
  }
}

const parseJSON = (text) => {
  const clean = text.replace(/```json\n?|\n?```/g, '').trim()
  return JSON.parse(clean)
}

// ─── Startup Validation ─────────────────────────────────────────────────────

export const validateStartupIdea = async (data) => {
  const { startupName, idea, industry, targetAudience, businessModel, budget, additionalContext } = data

  const cacheKey = `validate:${startupName}:${idea}:${industry}`
  const cached = cache.get(cacheKey)
  if (cached) return cached

  const prompt = `You are a world-class venture capitalist and startup analyst. Analyze this startup idea and return ONLY a valid JSON object (no markdown, no explanation, no preamble):

Startup Name: ${startupName}
Idea: ${idea}
Industry: ${industry}
Target Audience: ${targetAudience || 'Not specified'}
Business Model: ${businessModel || 'Not specified'}
Budget: ${budget || 'Not specified'}
Additional Context: ${additionalContext || 'None'}

Return this exact JSON:
{
  "validationScore": <number 0-100>,
  "investorReadinessScore": <number 0-100>,
  "summary": "<2-3 sentence executive summary>",
  "fundingProbability": <number 0-100>,
  "unicornPotential": <number 0-100>,
  "scores": {
    "productMarketFit": <0-100>,
    "marketDemand": <0-100>,
    "investorReadiness": <0-100>,
    "revenuePotential": <0-100>,
    "scalabilityScore": <0-100>,
    "innovationScore": <0-100>,
    "growthPotential": <0-100>
  },
  "swot": {
    "strengths": ["<s1>","<s2>","<s3>","<s4>"],
    "weaknesses": ["<w1>","<w2>","<w3>"],
    "opportunities": ["<o1>","<o2>","<o3>","<o4>"],
    "threats": ["<t1>","<t2>","<t3>"]
  },
  "competitors": [
    {"name":"<name>","description":"<desc>","threat":"High|Medium|Low","differentiator":"<how startup differs>","marketShare":"<estimate>"},
    {"name":"<name>","description":"<desc>","threat":"High|Medium|Low","differentiator":"<how startup differs>","marketShare":"<estimate>"},
    {"name":"<name>","description":"<desc>","threat":"High|Medium|Low","differentiator":"<how startup differs>","marketShare":"<estimate>"}
  ],
  "revenuePrediction": {
    "year1": <USD number>,
    "year2": <USD number>,
    "year3": <USD number>,
    "assumptions": ["<a1>","<a2>","<a3>"]
  },
  "marketSize": {
    "tam": "<Total Addressable Market estimate>",
    "sam": "<Serviceable Addressable Market estimate>",
    "som": "<Serviceable Obtainable Market estimate>"
  },
  "roadmap": [
    {"phase":"Phase 1: Foundation","duration":"Months 1-3","milestones":["<m1>","<m2>","<m3>"]},
    {"phase":"Phase 2: Launch","duration":"Months 4-6","milestones":["<m1>","<m2>","<m3>"]},
    {"phase":"Phase 3: Growth","duration":"Months 7-12","milestones":["<m1>","<m2>","<m3>"]},
    {"phase":"Phase 4: Scale","duration":"Year 2","milestones":["<m1>","<m2>","<m3>"]}
  ],
  "recommendations": ["<r1>","<r2>","<r3>","<r4>","<r5>"],
  "risks": ["<risk1>","<risk2>","<risk3>"],
  "growthOpportunities": ["<g1>","<g2>","<g3>"],
  "marketingStrategies": ["<ms1>","<ms2>","<ms3>"],
  "monetizationStrategies": ["<mon1>","<mon2>","<mon3>"],
  "pricingStrategy": "<recommended pricing approach>",
  "fundingStage": "<Pre-seed|Seed|Series A|Series B>",
  "valuation": "<estimated valuation range>",
  "keyMetrics": ["<kpi1>","<kpi2>","<kpi3>","<kpi4>"]
}`

  const text = await callGrok([{ role: 'user', content: prompt }], { temperature: 0.6, max_tokens: 3000 })
  const result = parseJSON(text)
  cache.set(cacheKey, result)
  return result
}

// ─── Generic AI Tool Runner ──────────────────────────────────────────────────

export const runAITool = async (toolId, input, promptTemplate) => {
  const cacheKey = `tool:${toolId}:${input.substring(0, 80)}`
  const cached = cache.get(cacheKey)
  if (cached) return cached

  const prompt = promptTemplate.replace('{input}', input)
  const result = await callGrok(
    [
      { role: 'system', content: 'You are an elite startup strategist, growth hacker, and venture capital advisor. Be highly specific, actionable, and insightful.' },
      { role: 'user', content: prompt },
    ],
    { temperature: 0.8, max_tokens: 1500 }
  )
  cache.set(cacheKey, result)
  return result
}

// ─── AI Co-Founder Chat ──────────────────────────────────────────────────────

export const chatWithCofounder = async (messages) => {
  const systemPrompt = `You are Alex, an AI Co-Founder and startup mentor with 20 years of experience building and investing in startups. You have deep expertise in product strategy, fundraising, growth hacking, team building, and go-to-market strategy. You've worked at Y Combinator, Sequoia Capital, and founded 3 successful startups.

Be conversational, direct, and deeply insightful. Give concrete advice, not generic platitudes. When appropriate, use bullet points, numbers, and structure to make information scannable. Always ask follow-up questions to better understand the founder's situation.`

  const formatted = [
    { role: 'system', content: systemPrompt },
    ...messages.map((m) => ({ role: m.role, content: m.content })),
  ]

  return callGrok(formatted, { temperature: 0.9, max_tokens: 1000 })
}

export default { validateStartupIdea, runAITool, chatWithCofounder }
