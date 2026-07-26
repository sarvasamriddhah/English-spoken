import { Router, Request, Response } from 'express';
import { AuthRequest } from '@middleware/auth';
import { AppError } from '@middleware/errorHandler';
import { db } from '@config/database';
import { v4 as uuid } from 'uuid';

const router = Router();

// Get daily content for a specific user based on their level
router.get('/daily', async (req: AuthRequest, res: Response) => {
  const user = await db.queryOne(
    'SELECT proficiency_level FROM users WHERE id = $1',
    [req.user!.id]
  );

  if (!user) {
    throw new AppError('User not found', 404, 'NOT_FOUND');
  }

  // Get random vocabulary item for user's level
  const vocab = await db.queryOne(
    `SELECT * FROM vocabulary WHERE difficulty_level = $1 ORDER BY RANDOM() LIMIT 1`,
    [user.proficiency_level]
  );

  // Get random idiom
  const idiom = await db.queryOne(`SELECT * FROM idioms ORDER BY RANDOM() LIMIT 1`);

  // Get random phrasal verb
  const phrasalVerb = await db.queryOne(
    `SELECT * FROM phrasal_verbs ORDER BY RANDOM() LIMIT 1`
  );

  res.json({
    success: true,
    data: {
      vocabulary: vocab,
      idiom,
      phrasalVerb,
      date: new Date().toISOString(),
    },
  });
});

// Search vocabulary
router.get('/search', async (req: Request, res: Response) => {
  const query = req.query.q as string;

  if (!query || query.length < 2) {
    throw new AppError('Query must be at least 2 characters', 400, 'VALIDATION_ERROR');
  }

  const results = await db.queryMany(
    `SELECT * FROM vocabulary WHERE word ILIKE $1 LIMIT 20`,
    [`%${query}%`]
  );

  res.json({
    success: true,
    data: results,
  });
});

// Get all idioms with pagination
router.get('/idioms', async (req: Request, res: Response) => {
  const limit = parseInt(req.query.limit as string) || 20;
  const offset = parseInt(req.query.offset as string) || 0;

  const idioms = await db.queryMany(
    `SELECT * FROM idioms ORDER BY created_at DESC LIMIT $1 OFFSET $2`,
    [limit, offset]
  );

  const total = await db.queryOne(`SELECT COUNT(*) as count FROM idioms`);

  res.json({
    success: true,
    data: idioms,
    pagination: {
      limit,
      offset,
      total: total.count,
    },
  });
});

// Get all phrasal verbs with pagination
router.get('/phrasal-verbs', async (req: Request, res: Response) => {
  const limit = parseInt(req.query.limit as string) || 20;
  const offset = parseInt(req.query.offset as string) || 0;

  const phrasalVerbs = await db.queryMany(
    `SELECT * FROM phrasal_verbs ORDER BY created_at DESC LIMIT $1 OFFSET $2`,
    [limit, offset]
  );

  const total = await db.queryOne(`SELECT COUNT(*) as count FROM phrasal_verbs`);

  res.json({
    success: true,
    data: phrasalVerbs,
    pagination: {
      limit,
      offset,
      total: total.count,
    },
  });
});

// Get vocabulary by difficulty level
router.get('/vocabulary/:level', async (req: Request, res: Response) => {
  const level = req.params.level;
  const limit = parseInt(req.query.limit as string) || 20;
  const offset = parseInt(req.query.offset as string) || 0;

  if (!['beginner', 'intermediate', 'advanced'].includes(level)) {
    throw new AppError('Invalid proficiency level', 400, 'VALIDATION_ERROR');
  }

  const vocab = await db.queryMany(
    `SELECT * FROM vocabulary WHERE difficulty_level = $1 ORDER BY created_at DESC LIMIT $2 OFFSET $3`,
    [level, limit, offset]
  );

  const total = await db.queryOne(
    `SELECT COUNT(*) as count FROM vocabulary WHERE difficulty_level = $1`,
    [level]
  );

  res.json({
    success: true,
    data: vocab,
    pagination: {
      limit,
      offset,
      total: total.count,
    },
  });
});

export default router;
