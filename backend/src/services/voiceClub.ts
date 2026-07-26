import { db } from '@config/database';
import { v4 as uuid } from 'uuid';

export class VoiceClubService {
  async createClub(userId: string, data: any) {
    const { title, topic, description, maxParticipants, startTime, duration } = data;

    const clubId = uuid();

    const club = await db.queryOne(
      `INSERT INTO voice_clubs (id, creator_id, title, topic, description, max_participants, start_time, duration, created_at) 
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, NOW()) RETURNING *`,
      [clubId, userId, title, topic, description, maxParticipants, startTime, duration]
    );

    return club;
  }

  async getActiveClubs() {
    const clubs = await db.queryMany(
      `SELECT * FROM voice_clubs WHERE start_time > NOW() ORDER BY start_time ASC`
    );

    return clubs;
  }
}
