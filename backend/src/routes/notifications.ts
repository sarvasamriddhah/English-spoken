import { Router, Request, Response } from 'express';
import { AuthRequest } from '@middleware/auth';

const router = Router();

// Get notifications
router.get('/', async (req: AuthRequest, res: Response) => {
  const limit = parseInt(req.query.limit as string) || 20;

  // TODO: Implement notification retrieval from database

  res.json({
    success: true,
    data: [],
  });
});

// Mark notification as read
router.put('/:notificationId/read', async (req: AuthRequest, res: Response) => {
  // TODO: Implement mark as read

  res.json({
    success: true,
    message: 'Notification marked as read',
  });
});

export default router;
