import { Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';
import quoteService from '../services/quoteService';
import { ApiResponse, AuthRequest } from '../types';

export class QuoteController {
  async createQuote(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      // Check validation errors
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: errors.array(),
        } as ApiResponse);
        return;
      }

      if (!req.user) {
        res.status(401).json({
          success: false,
          message: 'Authentication required',
        } as ApiResponse);
        return;
      }

      const { content } = req.body;
      const quote = await quoteService.createQuote(content, req.user.userId);

      res.status(201).json({
        success: true,
        message: 'Quote created successfully',
        data: { quote },
      } as ApiResponse);
    } catch (error) {
      next(error);
    }
  }

  async getAllQuotes(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const page = parseInt(req.query.page as string, 10) || 1;
      const limit = parseInt(req.query.limit as string, 10) || 10;

      // Validate pagination parameters
      if (page < 1 || limit < 1 || limit > 100) {
        res.status(400).json({
          success: false,
          message: 'Invalid pagination parameters. Page must be >= 1 and limit must be between 1 and 100.',
        } as ApiResponse);
        return;
      }

      const result = await quoteService.getAllQuotes(page, limit);

      res.status(200).json({
        success: true,
        message: 'Quotes retrieved successfully',
        data: result.data,
        pagination: result.pagination,
      } as ApiResponse);
    } catch (error) {
      next(error);
    }
  }

  async getMyQuotes(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.user) {
        res.status(401).json({
          success: false,
          message: 'Authentication required',
        } as ApiResponse);
        return;
      }

      const page = parseInt(req.query.page as string, 10) || 1;
      const limit = parseInt(req.query.limit as string, 10) || 10;

      // Validate pagination parameters
      if (page < 1 || limit < 1 || limit > 100) {
        res.status(400).json({
          success: false,
          message: 'Invalid pagination parameters. Page must be >= 1 and limit must be between 1 and 100.',
        } as ApiResponse);
        return;
      }

      const result = await quoteService.getMyQuotes(req.user.userId, page, limit);

      res.status(200).json({
        success: true,
        message: 'Your quotes retrieved successfully',
        data: result.data,
        pagination: result.pagination,
      } as ApiResponse);
    } catch (error) {
      next(error);
    }
  }

  async getQuoteById(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const quote = await quoteService.getQuoteById(id);

      if (!quote) {
        res.status(404).json({
          success: false,
          message: 'Quote not found',
        } as ApiResponse);
        return;
      }

      res.status(200).json({
        success: true,
        message: 'Quote retrieved successfully',
        data: { quote },
      } as ApiResponse);
    } catch (error) {
      next(error);
    }
  }

  async updateQuote(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      // Check validation errors
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: errors.array(),
        } as ApiResponse);
        return;
      }

      if (!req.user) {
        res.status(401).json({
          success: false,
          message: 'Authentication required',
        } as ApiResponse);
        return;
      }

      const { id } = req.params;
      const { content } = req.body;

      const quote = await quoteService.updateQuote(id, content, req.user.userId);

      res.status(200).json({
        success: true,
        message: 'Quote updated successfully',
        data: { quote },
      } as ApiResponse);
    } catch (error) {
      next(error);
    }
  }

  async deleteQuote(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.user) {
        res.status(401).json({
          success: false,
          message: 'Authentication required',
        } as ApiResponse);
        return;
      }

      const { id } = req.params;
      await quoteService.deleteQuote(id, req.user.userId);

      res.status(200).json({
        success: true,
        message: 'Quote deleted successfully',
      } as ApiResponse);
    } catch (error) {
      next(error);
    }
  }
}

export default new QuoteController();
