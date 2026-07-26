import { Router, Request, Response } from 'express';
import { AuthRequest } from '@middleware/auth';
import { AIPracticeService } from '@services/aiPractice';

const router = Router();
const aiPracticeService = new AIPracticeService();

// Start AI session
router.post('/start', async (req: AuthRequest, res: Response) => {
  const session = await aiPracticeService.startSession(req.user!.id, req.body);

  res.status(201).json({
    success: true,
    data: session,
  });
});

export default router;
