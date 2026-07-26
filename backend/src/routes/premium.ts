import { Router, Request, Response } from 'express';
import { AuthRequest } from '@middleware/auth';
import { subscriptionService } from '@services/subscription';
import { leaderboardService } from '@services/leaderboard';

const router = Router();

// Create subscription
router.post('/create', async (req: AuthRequest, res: Response) => {
  const { tier, paymentToken } = req.body;

  const subscription = await subscriptionService.createSubscription(
    req.user!.id,
    tier,
    paymentToken
  );

  res.status(201).json({
    success: true,
    data: subscription,
    message: 'Subscription created',
  });
});

// Cancel subscription
router.post('/cancel', async (req: AuthRequest, res: Response) => {
  await subscriptionService.cancelSubscription(req.user!.id);

  res.json({
    success: true,
    message: 'Subscription cancelled',
  });
});

// Get top leaderboard
router.get('/leaderboard/top', async (req: Request, res: Response) => {
  const limit = parseInt(req.query.limit as string) || 10;

  const leaderboard = await leaderboardService.getTopLeaderboard(limit);

  res.json({
    success: true,
    data: leaderboard,
  });
});

// Get user's rank context
router.get('/leaderboard/context', async (req: AuthRequest, res: Response) => {
  const context = await leaderboardService.getUserRankContext(req.user!.id);

  res.json({
    success: true,
    data: context,
  });
});

export default router;
