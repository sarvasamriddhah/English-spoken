import { Router, Request, Response } from 'express';
import { AuthRequest } from '@middleware/auth';
import { VoiceClubService } from '@services/voiceClub';

const router = Router();
const voiceClubService = new VoiceClubService();

// Create voice club
router.post('/create', async (req: AuthRequest, res: Response) => {
  const club = await voiceClubService.createClub(req.user!.id, req.body);

  res.status(201).json({
    success: true,
    data: club,
  });
});

// Get active clubs
router.get('/active', async (req: Request, res: Response) => {
  const clubs = await voiceClubService.getActiveClubs();

  res.json({
    success: true,
    data: clubs,
  });
});

export default router;
