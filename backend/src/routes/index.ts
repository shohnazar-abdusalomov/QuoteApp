import { Router } from 'express';
import authRoutes from './authRoutes';
import quoteRoutes from './quoteRoutes';

const router = Router();

// Health check endpoint
router.get('/health', (_req, res) => {
  res.status(200).json({
    success: true,
    message: 'Quotes Platform API is running',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development',
  });
});

// API routes
router.use('/auth', authRoutes);
router.use('/quotes', quoteRoutes);

export default router;
