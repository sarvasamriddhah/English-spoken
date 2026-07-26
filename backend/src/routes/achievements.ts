import { Router, Request, Response } from 'express';
import { AuthRequest } from '@middleware/auth';
import { AppError } from '@middleware/errorHandler';
import { db } from '@config/database';
import { v4 as uuid } from 'uuid';

const router = Router();

// Get user's badges
router.get('/:userId/badges', async (req: Request, res: Response) => {
  const badges = await db.queryMany(
    `SELECT * FROM user_badges WHERE user_id = $1 ORDER BY earned_at DESC`,
    [req.params.userId]
  );

  res.json({
    success: true,
    data: badges,
  });
});

// Award badge to user
router.post('/:userId/badges', async (req: AuthRequest, res: Response) => {
  // Only admins can award badges
  if (req.user!.role !== 'admin') {
    throw new AppError('Unauthorized', 403, 'FORBIDDEN');
  }

  const { badgeName, badgeDescription } = req.body;
  const badgeId = uuid();

  await db.query(
    `INSERT INTO user_badges (id, user_id, badge_name, badge_description) 
     VALUES ($1, $2, $3, $4) ON CONFLICT DO NOTHING`,
    [badgeId, req.params.userId, badgeName, badgeDescription]
  );

  res.status(201).json({
    success: true,
    data: { id: badgeId, badgeName, badgeDescription },
  });
});

// Auto-award badges based on achievements
router.post('/check-achievements/:userId', async (req: Request, res: Response) => {
  const userId = req.params.userId;

  // Get user stats
  const stats = await db.queryOne(
    `SELECT total_calls, fluency_score FROM user_analytics WHERE user_id = $1`,
    [userId]
  );

  if (!stats) {
    throw new AppError('User analytics not found', 404, 'NOT_FOUND');
  }

  const badgesEarned: any[] = [];

  // First call badge
  if (stats.total_calls === 1) {
    await db.query(
      `INSERT INTO user_badges (id, user_id, badge_name, badge_description) 
       VALUES ($1, $2, 'first_call', 'Completed your first call') ON CONFLICT DO NOTHING`,
      [uuid(), userId]
    );
    badgesEarned.push('first_call');
  }

  // 10 calls badge
  if (stats.total_calls === 10) {
    await db.query(
      `INSERT INTO user_badges (id, user_id, badge_name, badge_description) 
       VALUES ($1, $2, 'call_streak_10', 'Completed 10 calls') ON CONFLICT DO NOTHING`,
      [uuid(), userId]
    );
    badgesEarned.push('call_streak_10');
  }

  // Fluency milestone
  if (stats.fluency_score >= 80) {
    await db.query(
      `INSERT INTO user_badges (id, user_id, badge_name, badge_description) 
       VALUES ($1, $2, 'high_fluency', 'Achieved 80+ fluency score') ON CONFLICT DO NOTHING`,
      [uuid(), userId]
    );
    badgesEarned.push('high_fluency');
  }

  res.json({
    success: true,
    data: { badgesEarned },
  });
});

export default router;
