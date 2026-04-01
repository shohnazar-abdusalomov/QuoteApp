import quoteRepository from '../repositories/quoteRepository';
import { Quote, QuoteWithUser, PaginationParams, PaginatedResponse } from '../types';
import logger from '../config/logger';

export class QuoteService {
  async createQuote(content: string, userId: string): Promise<Quote> {
    // Validate content length
    if (content.trim().length < 10) {
      throw new Error('Quote must be at least 10 characters long');
    }

    if (content.trim().length > 1000) {
      throw new Error('Quote must not exceed 1000 characters');
    }

    const quote = await quoteRepository.create(content.trim(), userId);
    logger.info(`Quote created by user ${userId}: ${quote.id}`);

    return quote;
  }

  async getAllQuotes(page: number = 1, limit: number = 10): Promise<PaginatedResponse<QuoteWithUser>> {
    const pagination: PaginationParams = {
      page,
      limit,
      offset: (page - 1) * limit,
    };

    const { quotes, total } = await quoteRepository.findAll(pagination);
    const totalPages = Math.ceil(total / limit);

    return {
      data: quotes,
      pagination: {
        page,
        limit,
        total,
        totalPages,
        hasNext: page < totalPages,
        hasPrev: page > 1,
      },
    };
  }

  async getMyQuotes(userId: string, page: number = 1, limit: number = 10): Promise<PaginatedResponse<QuoteWithUser>> {
    const pagination: PaginationParams = {
      page,
      limit,
      offset: (page - 1) * limit,
    };

    const { quotes, total } = await quoteRepository.findByUserId(userId, pagination);
    const totalPages = Math.ceil(total / limit);

    return {
      data: quotes,
      pagination: {
        page,
        limit,
        total,
        totalPages,
        hasNext: page < totalPages,
        hasPrev: page > 1,
      },
    };
  }

  async getQuoteById(id: string): Promise<QuoteWithUser | null> {
    return quoteRepository.findById(id);
  }

  async updateQuote(id: string, content: string, userId: string): Promise<Quote> {
    // Validate content length
    if (content.trim().length < 10) {
      throw new Error('Quote must be at least 10 characters long');
    }

    if (content.trim().length > 1000) {
      throw new Error('Quote must not exceed 1000 characters');
    }

    const quote = await quoteRepository.update(id, content.trim(), userId);
    if (!quote) {
      throw new Error('Quote not found or you do not have permission to update it');
    }

    logger.info(`Quote updated: ${id} by user ${userId}`);

    return quote;
  }

  async deleteQuote(id: string, userId: string): Promise<void> {
    const deleted = await quoteRepository.delete(id, userId);
    if (!deleted) {
      throw new Error('Quote not found or you do not have permission to delete it');
    }

    logger.info(`Quote deleted: ${id} by user ${userId}`);
  }

  async deleteAllUserQuotes(userId: string): Promise<number> {
    const deletedCount = await quoteRepository.deleteByUserId(userId);
    logger.info(`Deleted ${deletedCount} quotes for user ${userId}`);
    return deletedCount;
  }
}

export default new QuoteService();
