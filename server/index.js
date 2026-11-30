import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { Enquiry } from './models/Enquiry.js';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const MONGODB_URI = process.env.MONGODB_URI || '';
const ALLOWED_ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:5173';

const VALID_SERVICES = new Set([
  'Gold Loan Assistance',
  'Instant Funding',
  'Gold Purchase',
  'General Enquiry',
]);

app.use(helmet());
app.use(
  cors({
    origin: ALLOWED_ORIGIN,
    methods: ['GET', 'POST'],
  })
);
app.use(express.json({ limit: '16kb' }));

const enquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 15,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many enquiries submitted recently. Please wait a few minutes and try again.',
  },
});

let isDbConnected = false;

async function connectDatabase() {
  if (!MONGODB_URI) {
    console.warn(
      '[Golden Gadre API] MONGODB_URI is not set. Running in demo-safe mode without database persistence.'
    );
    return;
  }

  try {
    await mongoose.connect(MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
    });
    isDbConnected = true;
    console.log('[Golden Gadre API] Connected to MongoDB.');
  } catch (error) {
    console.error('[Golden Gadre API] MongoDB connection error:', error.message);
  }
}

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    databaseConnected: isDbConnected,
    mode: isDbConnected ? 'database' : 'demo',
  });
});

app.post('/api/enquiries', enquiryLimiter, async (req, res) => {
  const { fullName, phone, email, service, message } = req.body || {};

  const cleanName = typeof fullName === 'string' ? fullName.trim() : '';
  const cleanPhone = typeof phone === 'string' ? phone.trim() : '';
  const cleanEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
  const cleanService = typeof service === 'string' ? service.trim() : '';
  const cleanMessage = typeof message === 'string' ? message.trim() : '';

  if (cleanName.length < 2 || cleanName.length > 120) {
    return res.status(400).json({
      success: false,
      message: 'Please provide a valid full name (2–120 characters).',
    });
  }

  const digits = cleanPhone.replace(/[^\d+]/g, '');
  if (digits.length < 7 || digits.length > 16) {
    return res.status(400).json({
      success: false,
      message: 'Please provide a valid phone number.',
    });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return res.status(400).json({
      success: false,
      message: 'Please provide a valid email address.',
    });
  }

  if (!VALID_SERVICES.has(cleanService)) {
    return res.status(400).json({
      success: false,
      message: 'Please select a valid service option.',
    });
  }

  if (cleanMessage.length < 10 || cleanMessage.length > 2000) {
    return res.status(400).json({
      success: false,
      message: 'Please enter a message between 10 and 2000 characters.',
    });
  }

  if (!isDbConnected) {
    return res.status(201).json({
      success: true,
      mode: 'demo',
      message:
        'Enquiry received in demo mode (MONGODB_URI not configured). Connect MongoDB in .env to persist enquiries.',
    });
  }

  try {
    const saved = await Enquiry.create({
      fullName: cleanName,
      phone: cleanPhone,
      email: cleanEmail,
      service: cleanService,
      message: cleanMessage,
    });

    return res.status(201).json({
      success: true,
      mode: 'database',
      referenceId: saved._id,
      message: 'Thank you. Your enquiry has been securely recorded for our team.',
    });
  } catch (error) {
    console.error('[Golden Gadre API] Failed to store enquiry:', error.message);
    return res.status(500).json({
      success: false,
      message: 'We could not record your enquiry right now. Please try again later.',
    });
  }
});

connectDatabase().then(() => {
  app.listen(PORT, () => {
    console.log(`[Golden Gadre API] Server listening on port ${PORT}`);
  });
});
