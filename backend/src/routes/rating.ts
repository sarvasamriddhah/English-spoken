import { Router, Request, Response } from 'express';
import { AuthRequest } from '@middleware/auth';
import { RatingService } from '@services/rating';

const router = Router();
const ratingService = new RatingService();

// Submit rating
router.post('/submit', async (req: AuthRequest, res: Response) => {
  const rating = await ratingService.submitRating(req.user!.id, req.body);

  res.status(201).json({
    success: true,
    data: rating,
  });
});

export default router;
