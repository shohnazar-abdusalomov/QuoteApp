import { body, param } from 'express-validator';

export const createQuoteValidator = [
  body('content')
    .trim()
    .isLength({ min: 10, max: 1000 })
    .withMessage('Quote must be between 10 and 1000 characters'),
];

export const updateQuoteValidator = [
  param('id')
    .isUUID()
    .withMessage('Invalid quote ID format'),

  body('content')
    .trim()
    .isLength({ min: 10, max: 1000 })
    .withMessage('Quote must be between 10 and 1000 characters'),
];

export const quoteIdValidator = [
  param('id')
    .isUUID()
    .withMessage('Invalid quote ID format'),
];
