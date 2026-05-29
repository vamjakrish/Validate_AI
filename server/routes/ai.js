import express from 'express'
import { protect } from '../middleware/auth.js'
import { aiLimiter } from '../middleware/rateLimiter.js'
import { runAITool, chatWithCofounder } from '../services/grokService.js'
import User from '../models/User.js'

const router = express.Router()

router.post('/tool', protect, aiLimiter, async (req, res) => {
  try {
    const { toolId, input, prompt } = req.body
    if (!input || !prompt) return res.status(400).json({ message: 'Input and tool selection required' })
    const result = await runAITool(toolId, input, prompt)
    await User.findByIdAndUpdate(req.user._id, { $inc: { aiUsage: 1 } })
    res.json({ result })
  } catch (err) {
    console.error('AI tool error:', err)
    res.status(500).json({ message: 'AI tool failed. Please try again.' })
  }
})

router.post('/chat', protect, aiLimiter, async (req, res) => {
  try {
    const { messages } = req.body
    if (!messages || !Array.isArray(messages)) return res.status(400).json({ message: 'Messages array required' })
    const reply = await chatWithCofounder(messages)
    await User.findByIdAndUpdate(req.user._id, { $inc: { aiUsage: 1 } })
    res.json({ reply })
  } catch (err) {
    console.error('Chat error:', err)
    res.status(500).json({ message: 'Chat failed. Please try again.' })
  }
})

export default router
