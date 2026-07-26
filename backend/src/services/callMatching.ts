import { db } from '@config/database';
import { redis } from '@config/redis';

export class CallMatchingService {
  /**
   * Find a suitable call partner based on proficiency level and availability
   */
  async findPartner(userId: string, incognito: boolean): Promise<string | null> {
    try {
      // Get user's proficiency level
      const user = await db.queryOne(
        'SELECT proficiency_level FROM users WHERE id = $1',
        [userId]
      );

      if (!user) return null;

      // Get queue key based on mode and proficiency
      const queueKey = `call_queue:${incognito ? 'incognito' : 'regular'}:${user.proficiency_level}`;

      // Get first person in queue
      const partner = await redis.rpop(queueKey);

      return partner;
    } catch (error) {
      console.error('Error finding partner:', error);
      return null;
    }
  }

  /**
   * Add user to waiting queue
   */
  async addToQueue(userId: string, incognito: boolean, proficiencyLevel: string): Promise<void> {
    try {
      const queueKey = `call_queue:${incognito ? 'incognito' : 'regular'}:${proficiencyLevel}`;
      await redis.lpush(queueKey, userId);

      // Set expiry (5 minutes)
      await redis.set(`queue_timeout:${userId}`, userId, 300);
    } catch (error) {
      console.error('Error adding to queue:', error);
    }
  }

  /**
   * Remove user from queue
   */
  async removeFromQueue(userId: string): Promise<void> {
    try {
      await redis.delete(`queue_timeout:${userId}`);
    } catch (error) {
      console.error('Error removing from queue:', error);
    }
  }

  /**
   * Calculate match quality score
   */
  calculateMatchScore(user1: any, user2: any): number {
    let score = 100;

    // Proficiency level compatibility
    const levels = ['beginner', 'intermediate', 'advanced'];
    const level1 = levels.indexOf(user1.proficiency_level);
    const level2 = levels.indexOf(user2.proficiency_level);
    const levelDiff = Math.abs(level1 - level2);

    if (levelDiff === 0) score += 30; // Same level
    else if (levelDiff === 1) score += 15; // Adjacent level

    // Geographic diversity (bonus)
    if (user1.country !== user2.country) score += 20;

    // Time zone compatibility (both online same time)
    score += 10;

    return score;
  }
}

export const callMatchingService = new CallMatchingService();
