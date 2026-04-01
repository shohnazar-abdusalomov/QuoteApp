import { Router } from 'express';
import quoteController from '../controllers/quoteController';
import { authenticate, optionalAuth } from '../middleware/auth';
import { createQuoteValidator, updateQuoteValidator, quoteIdValidator } from '../validators/quoteValidator';

const router = Router();

// Public routes
router.get('/', optionalAuth, quoteController.getAllQuotes);
router.get('/:id', optionalAuth, quoteIdValidator, quoteController.getQuoteById);

// Protected routes
router.post('/', authenticate, createQuoteValidator, quoteController.createQuote);
router.get('/user/me', authenticate, quoteController.getMyQuotes);
router.put('/:id', authenticate, updateQuoteValidator, quoteController.updateQuote);
router.delete('/:id', authenticate, quoteIdValidator, quoteController.deleteQuote);

export default router;
