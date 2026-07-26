import { Router, Request, Response } from 'express';
import { AuthRequest } from '@middleware/auth';
import { AnalyticsService } from '@services/analytics';

const router = Router();
const analyticsService = new AnalyticsService();

// Get dashboard
router.get('/dashboard', async (req: AuthRequest, res: Response) => {
  const dashboard = await analyticsService.getDashboard(req.user!.id);

  res.json({
    success: true,
    data: dashboard,
  });
});

export default router;
