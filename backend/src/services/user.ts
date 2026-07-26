import { db } from '@config/database';
import { AppError } from '@middleware/errorHandler';

export class UserService {
  async getUserProfile(userId: string) {
    const user = await db.queryOne(
      'SELECT id, email, name, proficiency_level, created_at FROM users WHERE id = $1',
      [userId]
    );

    if (!user) {
      throw new AppError('User not found', 404, 'NOT_FOUND');
    }

    return user;
  }

  async getUserById(userId: string) {
    const user = await db.queryOne(
      'SELECT id, email, name, proficiency_level, created_at FROM users WHERE id = $1',
      [userId]
    );

    if (!user) {
      throw new AppError('User not found', 404, 'NOT_FOUND');
    }

    return user;
  }

  async updateProfile(userId: string, data: any) {
    const { name, bio, proficiencyLevel } = data;

    const user = await db.queryOne(
      `UPDATE users SET name = COALESCE($1, name), bio = COALESCE($2, bio), proficiency_level = COALESCE($3, proficiency_level), updated_at = NOW()
       WHERE id = $4 RETURNING id, email, name, bio, proficiency_level`,
      [name, bio, proficiencyLevel, userId]
    );

    return user;
  }
}
