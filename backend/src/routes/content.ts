import { Router, Request, Response } from 'express';
import { ContentService } from '@services/content';

const router = Router();
const contentService = new ContentService();

// Get daily vocabulary
router.get('/vocabulary/daily', async (req: Request, res: Response) => {
  const vocab = await contentService.getDailyVocabulary();

  res.json({
    success: true,
    data: vocab,
  });
});

// Get daily idioms
router.get('/idioms/daily', async (req: Request, res: Response) => {
  const idiom = await contentService.getDailyIdiom();

  res.json({
    success: true,
    data: idiom,
  });
});

// Get daily phrasal verbs
router.get('/phrasal-verbs/daily', async (req: Request, res: Response) => {
  const phrasalVerb = await contentService.getDailyPhrasalVerb();

  res.json({
    success: true,
    data: phrasalVerb,
  });
});

export default router;
