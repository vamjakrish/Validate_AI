import mongoose from 'mongoose'

const reportSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  startupName: { type: String, required: true },
  idea: { type: String, required: true },
  industry: { type: String, required: true },
  targetAudience: String,
  businessModel: String,
  budget: String,
  additionalContext: String,
  validationScore: { type: Number, min: 0, max: 100 },
  aiAnalysis: {
    summary: String,
    scores: {
      productMarketFit: Number,
      marketDemand: Number,
      investorReadiness: Number,
      revenuePotential: Number,
      scalabilityScore: Number,
      innovationScore: Number,
      growthPotential: Number,
    },
    swot: {
      strengths: [String],
      weaknesses: [String],
      opportunities: [String],
      threats: [String],
    },
    competitors: [{
      name: String,
      description: String,
      threat: { type: String, enum: ['High', 'Medium', 'Low'] },
      differentiator: String,
    }],
    revenuePrediction: {
      year1: Number,
      year2: Number,
      year3: Number,
      assumptions: [String],
    },
    roadmap: [{
      phase: String,
      duration: String,
      milestones: [String],
    }],
    recommendations: [String],
    marketingStrategies: [String],
    monetizationStrategies: [String],
    fundingStage: String,
    valuation: String,
  },
  status: { type: String, enum: ['pending', 'completed', 'failed'], default: 'completed' },
}, { timestamps: true })

export default mongoose.model('Report', reportSchema)
