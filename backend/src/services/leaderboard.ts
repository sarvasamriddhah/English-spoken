import { db } from '@config/database';
import { redis } from '@config/redis';

interface LeaderboardEntry {
  userId: string;
  name: string;
  fluencyScore: number;
  totalCalls: number;
  rank: number;
}

export class LeaderboardService {
  /**
   * Update user's fluency score in leaderboard
   */
  async updateLeaderboard(userId: string, fluencyScore: number): Promise<void> {
    try {
      // Get user name
      const user = await db.queryOne('SELECT name FROM users WHERE id = $1', [userId]);

      if (!user) return;

      // Add to sorted set (higher score = higher rank)
      await redis.hSet(`leaderboard:${userId}`, 'score', fluencyScore.toString());
      await redis.hSet(`leaderboard:${userId}`, 'name', user.name);

      // Also update in a sorted set for ranking
      // Note: This would require additional Redis implementation
    } catch (error) {
      console.error('Leaderboard update error:', error);
    }
  }

  /**
   * Get top leaderboard entries
   */
  async getTopLeaderboard(limit: number = 10): Promise<LeaderboardEntry[]> {
    try {
      // Get top users by fluency score
      const users = await db.queryMany(
        `SELECT u.id, u.name, ua.fluency_score, ua.total_calls 
         FROM users u 
         JOIN user_analytics ua ON u.id = ua.user_id 
         ORDER BY ua.fluency_score DESC 
         LIMIT $1`,
        [limit]
      );

      return users.map((user: any, index: number) => ({
        userId: user.id,
        name: user.name,
        fluencyScore: Math.round(user.fluency_score),
        totalCalls: user.total_calls,
        rank: index + 1,
      }));
    } catch (error) {
      console.error('Leaderboard retrieval error:', error);
      return [];
    }
  }

  /**
   * Get user's rank and nearby users
   */
  async getUserRankContext(userId: string, contextSize: number = 5): Promise<LeaderboardEntry[]> {
    try {
      // Get user's rank
      const userRank = await db.queryOne(
        `SELECT ROW_NUMBER() OVER (ORDER BY ua.fluency_score DESC) as rank 
         FROM users u 
         JOIN user_analytics ua ON u.id = ua.user_id 
         WHERE u.id = $1`,
        [userId]
      );

      if (!userRank) return [];

      const rank = userRank.rank;
      const offset = Math.max(0, rank - contextSize - 1);

      // Get users around this rank
      const users = await db.queryMany(
        `SELECT u.id, u.name, ua.fluency_score, ua.total_calls 
         FROM users u 
         JOIN user_analytics ua ON u.id = ua.user_id 
         ORDER BY ua.fluency_score DESC 
         LIMIT $1 OFFSET $2`,
        [contextSize * 2 + 1, offset]
      );

      return users.map((user: any, index: number) => ({
        userId: user.id,
        name: user.name,
        fluencyScore: Math.round(user.fluency_score),
        totalCalls: user.total_calls,
        rank: offset + index + 1,
      }));
    } catch (error) {
      console.error('User rank context error:', error);
      return [];
    }
  }
}

export const leaderboardService = new LeaderboardService();
