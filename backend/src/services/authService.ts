import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import userRepository from '../repositories/userRepository';
import refreshTokenRepository from '../repositories/refreshTokenRepository';
import { AuthTokens, JwtPayload, User } from '../types';
import logger from '../config/logger';

export class AuthService {
  private readonly jwtSecret: string;
  private readonly jwtRefreshSecret: string;
  private readonly jwtExpire: string;
  private readonly jwtRefreshExpire: string;

  constructor() {
    this.jwtSecret = process.env.JWT_SECRET || 'default-secret';
    this.jwtRefreshSecret = process.env.JWT_REFRESH_SECRET || 'default-refresh-secret';
    this.jwtExpire = process.env.JWT_EXPIRE || '15m';
    this.jwtRefreshExpire = process.env.JWT_REFRESH_EXPIRE || '7d';
  }

  async register(username: string, email: string, password: string): Promise<{ user: Omit<User, 'password_hash'>; tokens: AuthTokens }> {
    // Check if user already exists
    const existingUser = await userRepository.findByEmail(email);
    if (existingUser) {
      throw new Error('User with this email already exists');
    }

    const existingUsername = await userRepository.findByUsername(username);
    if (existingUsername) {
      throw new Error('Username is already taken');
    }

    // Hash password
    const salt = await bcrypt.genSalt(12);
    const passwordHash = await bcrypt.hash(password, salt);

    // Create user
    const user = await userRepository.create(username, email, passwordHash);

    // Generate tokens
    const tokens = await this.generateTokens(user);

    logger.info(`User registered: ${user.email}`);

    return {
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role,
        created_at: user.created_at,
        updated_at: user.updated_at,
      },
      tokens,
    };
  }

  async login(email: string, password: string): Promise<{ user: Omit<User, 'password_hash'>; tokens: AuthTokens }> {
    // Find user by email
    const user = await userRepository.findByEmail(email);
    if (!user) {
      throw new Error('Invalid email or password');
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, user.password_hash);
    if (!isPasswordValid) {
      throw new Error('Invalid email or password');
    }

    // Generate tokens
    const tokens = await this.generateTokens(user);

    logger.info(`User logged in: ${user.email}`);

    return {
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role,
        created_at: user.created_at,
        updated_at: user.updated_at,
      },
      tokens,
    };
  }

  async refreshTokens(refreshToken: string): Promise<AuthTokens> {
    // Verify refresh token exists and is valid
    const storedToken = await refreshTokenRepository.findByToken(refreshToken);
    if (!storedToken) {
      throw new Error('Invalid or expired refresh token');
    }

    // Verify JWT
    let payload: JwtPayload;
    try {
      payload = jwt.verify(refreshToken, this.jwtRefreshSecret) as JwtPayload;
    } catch (error) {
      // Revoke the token if JWT verification fails
      await refreshTokenRepository.revokeToken(refreshToken);
      throw new Error('Invalid or expired refresh token');
    }

    // Get user
    const user = await userRepository.findById(payload.userId);
    if (!user) {
      throw new Error('User not found');
    }

    // Revoke old refresh token (token rotation)
    await refreshTokenRepository.revokeToken(refreshToken);

    // Generate new tokens
    const tokens = await this.generateTokens(user);

    logger.info(`Tokens refreshed for user: ${user.email}`);

    return tokens;
  }

  async logout(refreshToken: string): Promise<void> {
    await refreshTokenRepository.revokeToken(refreshToken);
    logger.info('User logged out');
  }

  async logoutAll(userId: string): Promise<void> {
    await refreshTokenRepository.revokeAllUserTokens(userId);
    logger.info(`All sessions logged out for user: ${userId}`);
  }

  private async generateTokens(user: User): Promise<AuthTokens> {
    const payload: JwtPayload = {
      userId: user.id,
      email: user.email,
      role: user.role,
    };

    // Generate access token
    const accessToken = jwt.sign(payload, this.jwtSecret, {
      expiresIn: this.jwtExpire,
    } as jwt.SignOptions);

    // Generate refresh token
    const refreshToken = jwt.sign(payload, this.jwtRefreshSecret, {
      expiresIn: this.jwtRefreshExpire,
    } as jwt.SignOptions);

    // Calculate expiration date
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7); // 7 days

    // Store refresh token in database
    await refreshTokenRepository.create(refreshToken, user.id, expiresAt);

    return { accessToken, refreshToken };
  }

  async verifyAccessToken(token: string): Promise<JwtPayload> {
    try {
      const payload = jwt.verify(token, this.jwtSecret) as JwtPayload;
      return payload;
    } catch (error) {
      throw new Error('Invalid or expired access token');
    }
  }

  async cleanupExpiredTokens(): Promise<number> {
    const deletedCount = await refreshTokenRepository.deleteExpiredTokens();
    logger.info(`Cleaned up ${deletedCount} expired refresh tokens`);
    return deletedCount;
  }
}

export default new AuthService();
