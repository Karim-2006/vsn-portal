/**
 * This is a API server
 */

import express, {
  type Request,
  type Response,
  type NextFunction,
} from 'express'
import cors from 'cors'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'
import path from 'path'
import dotenv from 'dotenv'
import { fileURLToPath } from 'url'
import morganMiddleware from './middleware/logger.js'
import logger from './lib/logger.js'
import authRoutes from './routes/auth.js'
import studentRoutes from './routes/students.js'
import attendanceRoutes from './routes/attendance.js'
import performanceRoutes from './routes/performance.js'
import announcementRoutes from './routes/announcements.js'
import formRoutes from './routes/forms.js'
import matchRoutes from './routes/matches.js'
import publicRoutes from './routes/public.js'
import analyticsRoutes from './routes/analytics.js'

// for esm mode
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// load env
dotenv.config()

const app: express.Application = express()

// Serve static files from dist
const distPath = path.join(__dirname, '../dist')
app.use(express.static(distPath))

// Serve uploaded files
const uploadsPath = path.join(__dirname, 'uploads')
app.use('/uploads', express.static(uploadsPath))

// Security Headers
app.use(helmet())

// Rate Limiting
const limiter = rateLimit({
	windowMs: 15 * 60 * 1000, // 15 minutes
	limit: 100, // Limit each IP to 100 requests per `window` (here, per 15 minutes).
	standardHeaders: 'draft-7', // draft-6: `RateLimit-*` headers; draft-7: combined `RateLimit` header
	legacyHeaders: false, // Disable the `X-RateLimit-*` headers.
})
app.use(limiter)

const authLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  limit: 10, // Limit each IP to 10 login requests per hour
  message: 'Too many login attempts, please try again after an hour',
  standardHeaders: 'draft-7',
  legacyHeaders: false,
});
app.use('/api/auth', authLimiter);

const publicLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  limit: 60, // 60 requests per minute per IP
  standardHeaders: 'draft-7',
  legacyHeaders: false,
});
app.use('/api/public', publicLimiter);

// Logging
app.use(morganMiddleware)

// CORS Configuration
app.use(cors({
  origin: process.env.NODE_ENV === 'production' 
    ? process.env.FRONTEND_URL || false 
    : ['http://localhost:3000', 'http://localhost:5173'], // Allow both for dev flexibility
  credentials: true
}))

app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true, limit: '10mb' }))

/**
 * API Routes
 */
app.use('/api/auth', authRoutes)
app.use('/api/students', studentRoutes)
app.use('/api/attendance', attendanceRoutes)
app.use('/api/performance', performanceRoutes)
app.use('/api/announcements', announcementRoutes)
app.use('/api/forms', formRoutes)
app.use('/api/matches', matchRoutes)
app.use('/api/public', publicRoutes)
app.use('/api/analytics', analyticsRoutes)

/**
 * health
 */
app.use(
  '/api/health',
  (req: Request, res: Response): void => {
    res.status(200).json({
      success: true,
      message: 'ok',
    })
  },
)

/**
 * error handler middleware
 */
import { errorHandler } from './middleware/error.js'

app.use(errorHandler)

/**
 * API 404 handler
 */
app.use('/api/*', (req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    error: 'API not found',
  })
})

/**
 * SPA Catch-all
 */
app.get('*', (req: Request, res: Response) => {
  res.sendFile(path.join(distPath, 'index.html'), (err) => {
    if (err) {
      res.status(404).send('Not Found')
    }
  })
})

export default app
