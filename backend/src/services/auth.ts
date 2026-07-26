import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { db } from '@config/database';
import { AppError } from '@middleware/errorHandler';
import { v4 as uuid } from 'uuid';

export class AuthService {
  async register(data: any) {
    const { email, password, name, proficiencyLevel } = data;

    // Check if user exists
    const existingUser = await db.queryOne(
      'SELECT id FROM users WHERE email = $1',
      [email]
    );

    if (existingUser) {
      throw new AppError('Email already registered', 400, 'EMAIL_EXISTS');
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const userId = uuid();
    const user = await db.queryOne(
      `INSERT INTO users (id, email, password, name, proficiency_level, created_at) 
       VALUES ($1, $2, $3, $4, $5, NOW()) RETURNING id, email, name, proficiency_level`,
      [userId, email, hashedPassword, name, proficiencyLevel]
    );

    // Generate tokens
    const token = this.generateToken(user.id, user.email, 'user');
    const refreshToken = this.generateRefreshToken(user.id);

    return {
      token,
      refreshToken,
      user,
    };
  }

  async login(email: string, password: string) {
    const user = await db.queryOne(
      'SELECT id, email, password, name, proficiency_level FROM users WHERE email = $1',
      [email]
    );

    if (!user) {
      throw new AppError('Invalid credentials', 401, 'INVALID_CREDENTIALS');
    }

    const passwordMatch = await bcrypt.compare(password, user.password);

    if (!passwordMatch) {
      throw new AppError('Invalid credentials', 401, 'INVALID_CREDENTIALS');
    }

    const token = this.generateToken(user.id, user.email, 'user');
    const refreshToken = this.generateRefreshToken(user.id);

    return {
      token,
      refreshToken,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        proficiencyLevel: user.proficiency_level,
      },
    };
  }

  async refreshToken(refreshToken: string) {
    try {
      const decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET || 'secret') as any;

      const user = await db.queryOne(
        'SELECT id, email FROM users WHERE id = $1',
        [decoded.id]
      );

      if (!user) {
        throw new AppError('User not found', 404, 'NOT_FOUND');
      }

      const token = this.generateToken(user.id, user.email, 'user');

      return { token };
    } catch (error) {
      throw new AppError('Invalid refresh token', 401, 'INVALID_TOKEN');
    }
  }

  private generateToken(userId: string, email: string, role: string): string {
    return jwt.sign(
      { id: userId, email, role },
      process.env.JWT_SECRET || 'secret',
      { expiresIn: process.env.JWT_EXPIRY || '7d' }
    );
  }

  private generateRefreshToken(userId: string): string {
    return jwt.sign(
      { id: userId },
      process.env.REFRESH_TOKEN_SECRET || 'secret',
      { expiresIn: process.env.REFRESH_TOKEN_EXPIRY || '30d' }
    );
  }
}
