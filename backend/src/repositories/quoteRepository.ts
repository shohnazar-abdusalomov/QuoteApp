import pool from '../config/database';
import { Quote, QuoteWithUser, PaginationParams } from '../types';

export class QuoteRepository {
  async create(content: string, userId: string): Promise<Quote> {
    const query = `
      INSERT INTO quotes (content, user_id)
      VALUES ($1, $2)
      RETURNING id, content, user_id, created_at, updated_at
    `;
    const values = [content, userId];
    const result = await pool.query(query, values);
    return result.rows[0];
  }

  async findById(id: string): Promise<QuoteWithUser | null> {
    const query = `
      SELECT q.id, q.content, q.user_id, q.created_at, q.updated_at, u.username
      FROM quotes q
      JOIN users u ON q.user_id = u.id
      WHERE q.id = $1
    `;
    const result = await pool.query(query, [id]);
    return result.rows[0] || null;
  }

  async findAll(pagination: PaginationParams): Promise<{ quotes: QuoteWithUser[]; total: number }> {
    const { limit, offset } = pagination;

    // Get total count
    const countQuery = 'SELECT COUNT(*) FROM quotes';
    const countResult = await pool.query(countQuery);
    const total = parseInt(countResult.rows[0].count, 10);

    // Get paginated quotes with user info
    const query = `
      SELECT q.id, q.content, q.user_id, q.created_at, q.updated_at, u.username
      FROM quotes q
      JOIN users u ON q.user_id = u.id
      ORDER BY q.created_at DESC
      LIMIT $1 OFFSET $2
    `;
    const result = await pool.query(query, [limit, offset]);

    return {
      quotes: result.rows,
      total,
    };
  }

  async findByUserId(userId: string, pagination: PaginationParams): Promise<{ quotes: QuoteWithUser[]; total: number }> {
    const { limit, offset } = pagination;

    // Get total count for user
    const countQuery = 'SELECT COUNT(*) FROM quotes WHERE user_id = $1';
    const countResult = await pool.query(countQuery, [userId]);
    const total = parseInt(countResult.rows[0].count, 10);

    // Get paginated quotes for user
    const query = `
      SELECT q.id, q.content, q.user_id, q.created_at, q.updated_at, u.username
      FROM quotes q
      JOIN users u ON q.user_id = u.id
      WHERE q.user_id = $1
      ORDER BY q.created_at DESC
      LIMIT $2 OFFSET $3
    `;
    const result = await pool.query(query, [userId, limit, offset]);

    return {
      quotes: result.rows,
      total,
    };
  }

  async update(id: string, content: string, userId: string): Promise<Quote | null> {
    const query = `
      UPDATE quotes
      SET content = $1
      WHERE id = $2 AND user_id = $3
      RETURNING id, content, user_id, created_at, updated_at
    `;
    const result = await pool.query(query, [content, id, userId]);
    return result.rows[0] || null;
  }

  async delete(id: string, userId: string): Promise<boolean> {
    const query = 'DELETE FROM quotes WHERE id = $1 AND user_id = $2';
    const result = await pool.query(query, [id, userId]);
    return (result.rowCount ?? 0) > 0;
  }

  async deleteByUserId(userId: string): Promise<number> {
    const query = 'DELETE FROM quotes WHERE user_id = $1';
    const result = await pool.query(query, [userId]);
    return result.rowCount ?? 0;
  }
}

export default new QuoteRepository();
