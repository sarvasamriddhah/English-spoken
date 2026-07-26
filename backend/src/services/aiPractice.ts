import { db } from '@config/database';
import { v4 as uuid } from 'uuid';

export class AIPracticeService {
  async startSession(userId: string, data: any) {
    const { scenario, difficulty, topic } = data;

    const sessionId = uuid();

    const session = await db.queryOne(
      `INSERT INTO ai_practice_sessions (id, user_id, scenario, difficulty, topic, status, created_at) 
       VALUES ($1, $2, $3, $4, $5, 'active', NOW()) RETURNING *`,
      [sessionId, userId, scenario, difficulty, topic]
    );

    return session;
  }
}
