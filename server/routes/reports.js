import express from 'express'
import { protect } from '../middleware/auth.js'
import { aiLimiter } from '../middleware/rateLimiter.js'
import Report from '../models/Report.js'
import User from '../models/User.js'
import { validateStartupIdea } from '../services/aiService.js'

const router = express.Router()

router.post('/validate', protect, aiLimiter, async (req, res) => {
  try {
    const { startupName, idea, industry, targetAudience, businessModel, budget, additionalContext } = req.body
    if (!startupName || !idea || !industry) {
      return res.status(400).json({ message: 'Startup name, idea, and industry are required' })
    }

    const user = await User.findById(req.user._id)
    if (user.plan === 'free' && user.validationsUsed >= 3) {
      return res.status(403).json({ message: 'Free plan limit reached. Upgrade to Pro for unlimited validations.' })
    }

    const aiResult = await validateStartupIdea({ startupName, idea, industry, targetAudience, businessModel, budget, additionalContext })

    const report = await Report.create({
      user: req.user._id,
      startupName,
      idea,
      industry,
      targetAudience,
      businessModel,
      budget,
      additionalContext,
      validationScore: aiResult.validationScore,
      aiAnalysis: aiResult,
    })

    await User.findByIdAndUpdate(req.user._id, { $inc: { validationsUsed: 1 } })

    res.status(201).json({ report })
  } catch (err) {
    console.error('Validation error:', err)
    res.status(500).json({ message: 'Failed to validate idea. Please try again.' })
  }
})

router.get('/', protect, async (req, res) => {
  try {
    const reports = await Report.find({ user: req.user._id }).sort({ createdAt: -1 }).select('-aiAnalysis')
    res.json({ reports })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.get('/:id', protect, async (req, res) => {
  try {
    const report = await Report.findOne({ _id: req.params.id, user: req.user._id })
    if (!report) return res.status(404).json({ message: 'Report not found' })
    res.json({ report })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.delete('/:id', protect, async (req, res) => {
  try {
    await Report.findOneAndDelete({ _id: req.params.id, user: req.user._id })
    res.json({ message: 'Report deleted' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

export default router
