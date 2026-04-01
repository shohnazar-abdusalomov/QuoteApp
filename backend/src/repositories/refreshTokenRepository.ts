import pool from '../config/database';
import { RefreshToken } from '../types';

export class RefreshTokenRepository {
  async create(token: string, userId: string, expiresAt: Date): Promise<RefreshToken> {
    const query = `
      INSERT INTO refresh_tokens (token, user_id, expires_at)
      VALUES ($1, $2, $3)
      RETURNING id, token, user_id, expires_at, created_at, is_revoked
    `;
    const values = [token, userId, expiresAt];
    const result = await pool.query(query, values);
    return result.rows[0];
  }

  async findByToken(token: string): Promise<RefreshToken | null> {
    const query = `
      SELECT id, token, user_id, expires_at, created_at, is_revoked
      FROM refresh_tokens
      WHERE token = $1 AND is_revoked = FALSE AND expires_at > NOW()
    `;
    const result = await pool.query(query, [token]);
    return result.rows[0] || null;
  }

  async findByUserId(userId: string): Promise<RefreshToken[]> {
    const query = `
      SELECT id, token, user_id, expires_at, created_at, is_revoked
      FROM refresh_tokens
      WHERE user_id = $1 AND is_revoked = FALSE AND expires_at > NOW()
      ORDER BY created_at DESC
    `;
    const result = await pool.query(query, [userId]);
    return result.rows;
  }

  async revokeToken(token: string): Promise<boolean> {
    const query = `
      UPDATE refresh_tokens
      SET is_revoked = TRUE
      WHERE token = $1
    `;
    const result = await pool.query(query, [token]);
    return (result.rowCount ?? 0) > 0;
  }

  async revokeAllUserTokens(userId: string): Promise<number> {
    const query = `
      UPDATE refresh_tokens
      SET is_revoked = TRUE
      WHERE user_id = $1 AND is_revoked = FALSE
    `;
    const result = await pool.query(query, [userId]);
    return result.rowCount ?? 0;
  }

  async deleteExpiredTokens(): Promise<number> {
    const query = 'DELETE FROM refresh_tokens WHERE expires_at < NOW()';
    const result = await pool.query(query);
    return result.rowCount ?? 0;
  }

  async deleteByUserId(userId: string): Promise<number> {
    const query = 'DELETE FROM refresh_tokens WHERE user_id = $1';
    const result = await pool.query(query, [userId]);
    return result.rowCount ?? 0;
  }
}

export default new RefreshTokenRepository();
