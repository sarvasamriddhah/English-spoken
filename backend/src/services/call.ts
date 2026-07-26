import { db } from '@config/database';
import { redis } from '@config/redis';
import { AppError } from '@middleware/errorHandler';
import { v4 as uuid } from 'uuid';

export class CallService {
  async initiateCall(userId: string, incognito: boolean) {
    const callId = uuid();

    const call = await db.queryOne(
      `INSERT INTO calls (id, initiator_id, incognito, status, created_at) 
       VALUES ($1, $2, $3, 'pending', NOW()) 
       RETURNING id, initiator_id, status, incognito, created_at`,
      [callId, userId, incognito]
    );

    // Store in queue for matching
    await redis.lpush(`call_queue:${incognito ? 'incognito' : 'regular'}`, callId);

    return call;
  }

  async acceptCall(callId: string, userId: string) {
    const call = await db.queryOne(
      `UPDATE calls SET receiver_id = $1, status = 'active', started_at = NOW(), updated_at = NOW()
       WHERE id = $2 AND status = 'pending' RETURNING *`,
      [userId, callId]
    );

    if (!call) {
      throw new AppError('Call not found or already answered', 404, 'NOT_FOUND');
    }

    return call;
  }

  async endCall(callId: string) {
    const call = await db.queryOne(
      `UPDATE calls SET status = 'ended', ended_at = NOW(), updated_at = NOW()
       WHERE id = $1 RETURNING *`,
      [callId]
    );

    if (!call) {
      throw new AppError('Call not found', 404, 'NOT_FOUND');
    }

    return call;
  }

  async getCallHistory(userId: string, limit: number = 20, offset: number = 0) {
    const calls = await db.queryMany(
      `SELECT * FROM calls WHERE (initiator_id = $1 OR receiver_id = $1) 
       AND status = 'ended' ORDER BY ended_at DESC LIMIT $2 OFFSET $3`,
      [userId, limit, offset]
    );

    return calls;
  }
}
