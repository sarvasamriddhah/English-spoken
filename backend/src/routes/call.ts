import { Router, Request, Response } from 'express';
import { AuthRequest } from '@middleware/auth';
import { CallService } from '@services/call';

const router = Router();
const callService = new CallService();

// Initiate call
router.post('/initiate', async (req: AuthRequest, res: Response) => {
  const { incognito } = req.body;

  const call = await callService.initiateCall(req.user!.id, incognito || false);

  res.status(201).json({
    success: true,
    data: call,
  });
});

// Accept call
router.post('/:callId/accept', async (req: AuthRequest, res: Response) => {
  const call = await callService.acceptCall(req.params.callId, req.user!.id);

  res.json({
    success: true,
    data: call,
  });
});

// End call
router.post('/:callId/end', async (req: AuthRequest, res: Response) => {
  const call = await callService.endCall(req.params.callId);

  res.json({
    success: true,
    data: call,
  });
});

// Get call history
router.get('/history', async (req: AuthRequest, res: Response) => {
  const limit = parseInt(req.query.limit as string) || 20;
  const offset = parseInt(req.query.offset as string) || 0;

  const calls = await callService.getCallHistory(req.user!.id, limit, offset);

  res.json({
    success: true,
    data: calls,
  });
});

export default router;
