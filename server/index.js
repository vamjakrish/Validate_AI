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

// Debug
console.log('Mongo URI:', process.env.MONGODB_URI)

// CORS FIX
app.use(
cors({
origin: true,
credentials: true,
})
)

app.use(express.json({ limit: '10mb' }))

// Rate Limiter
app.use('/api', apiLimiter)

// Routes
app.use('/api/auth', authRoutes)
app.use('/api/reports', reportRoutes)
app.use('/api/ai', aiRoutes)

// Health Check
app.get('/api/health', (req, res) => {
res.json({
status: 'OK',
timestamp: new Date().toISOString(),
})
})

// Root Route
app.get('/', (req, res) => {
res.json({
message: 'ValidateAI Backend Running 🚀',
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
