const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const env = require('./config/env');

const authRoutes = require('./routes/authRoutes');
const profileRoutes = require('./routes/profileRoutes');
const projectRoutes = require('./routes/projectRoutes');
const messageRoutes = require('./routes/messageRoutes');
const experienceRoutes = require('./routes/experienceRoutes');
const educationRoutes = require('./routes/educationRoutes');
const skillRoutes = require('./routes/skillRoutes');
const certificationRoutes = require('./routes/certificationRoutes');
const researchRoutes = require('./routes/researchRoutes');
const uploadRoutes = require('./routes/uploadRoutes');

const { notFoundHandler, errorMiddleware } = require('./middleware/errorMiddleware');

const app = express();

// Required behind Render's proxy so req.ip reflects the real client IP
app.set('trust proxy', 1);

// Secure HTTP headers
app.use(helmet());

const allowedOrigins = env.corsOrigin
  ? env.corsOrigin.split(',').map((origin) => origin.trim()).filter(Boolean)
  : [];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true);
      if (allowedOrigins.length === 0 || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error('Not allowed by CORS'));
    },
    credentials: true,
  })
);

// Generous limit for public GET endpoints (400 requests / 15 min per IP)
const publicReadLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 400,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { success: false, message: 'Too many requests, please try again later.' },
});

// General API limit for non-GET routes (150 requests / 15 min per IP)
const apiWriteLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 150,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { success: false, message: 'Too many requests, please try again later.' },
});

// Strict limit for contact submissions & admin login (8 attempts / 15 min per IP)
const strictLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 8,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { success: false, message: 'Too many attempts. Please try again in 15 minutes.' },
});

app.use('/api', (req, res, next) => {
  if (req.method === 'GET') {
    return publicReadLimiter(req, res, next);
  }
  return apiWriteLimiter(req, res, next);
});

app.use('/api/auth/login', strictLimiter);
app.use('/api/messages', (req, res, next) => {
  if (req.method === 'POST') return strictLimiter(req, res, next);
  return next();
});

// Body parsers (note: multipart/form-data uploads are handled by multer in upload/profile routes)
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));

app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'API is running',
    environment: env.nodeEnv,
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/messages', messageRoutes);
app.use('/api/experiences', experienceRoutes);
app.use('/api/education', educationRoutes);
app.use('/api/skills', skillRoutes);
app.use('/api/certifications', certificationRoutes);
app.use('/api/research', researchRoutes);
app.use('/api/uploads', uploadRoutes);

app.use(notFoundHandler);
app.use(errorMiddleware);

module.exports = app;