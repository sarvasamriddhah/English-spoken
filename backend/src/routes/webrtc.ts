import { Router, Request, Response } from 'express';
import { AuthRequest } from '@middleware/auth';
import { AppError } from '@middleware/errorHandler';
import { v4 as uuid } from 'uuid';
import { db } from '@config/database';
import { redis } from '@config/redis';

const router = Router();

// WebRTC Signaling - Get ICE candidates
router.post('/ice-servers', (req: Request, res: Response) => {
  const iceServers = [
    { urls: ['stun:stun.l.google.com:19302'] },
    { urls: ['stun:stun1.l.google.com:19302'] },
  ];

  res.json({
    success: true,
    data: { iceServers },
  });
});

// Get user's recent calls count for rate limiting
router.get('/quota', async (req: AuthRequest, res: Response) => {
  const today = new Date().toISOString().split('T')[0];
  const key = `calls:${req.user!.id}:${today}`;
  const count = await redis.get(key);

  const user = await db.queryOne(
    'SELECT subscription_tier FROM users WHERE id = $1',
    [req.user!.id]
  );

  const limits: Record<string, number> = {
    free: 3,
    premium: 999,
    pro: 999,
  };

  const limit = limits[user?.subscription_tier || 'free'];
  const used = parseInt(count || '0');

  res.json({
    success: true,
    data: {
      limit,
      used,
      remaining: Math.max(0, limit - used),
    },
  });
});

export default router;
