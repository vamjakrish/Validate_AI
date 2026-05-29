import dotenv from 'dotenv'
dotenv.config()

import express from 'express'
import cors from 'cors'

import { connectDB } from './config/db.js'
import authRoutes from './routes/auth.js'
import reportRoutes from './routes/reports.js'
import aiRoutes from './routes/ai.js'
import { errorHandler } from './middleware/errorHandler.js'
import { apiLimiter } from './middleware/rateLimiter.js'

const app = express()
const PORT = process.env.PORT || 5000

// Debug check
console.log('Mongo URI:', process.env.MONGODB_URI)

// Middleware
app.use(
  cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true
  })
)

app.use(express.json({ limit: '10mb' }))

// Rate Limiter
app.use('/api', apiLimiter)

// Routes
app.use('/api/auth', authRoutes)
app.use('/api/reports', reportRoutes)
app.use('/api/ai', aiRoutes)

// Health Route
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString()
  })
})

// Error Handler
app.use(errorHandler)

// Start Server
connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`)
    })
  })
  .catch((err) => {
    console.error('❌ Failed to connect DB:', err.message)
  })