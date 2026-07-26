import { db } from '@config/database';
import { v4 as uuid } from 'uuid';

export class RatingService {
  async submitRating(userId: string, data: any) {
    const { callId, rating, tags, comment } = data;

    const ratingId = uuid();

    const newRating = await db.queryOne(
      `INSERT INTO ratings (id, call_id, rater_id, rating, tags, comment, created_at) 
       VALUES ($1, $2, $3, $4, $5, $6, NOW()) RETURNING *`,
      [ratingId, callId, userId, rating, JSON.stringify(tags), comment]
    );

    return newRating;
  }
}
