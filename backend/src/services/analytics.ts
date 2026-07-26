import { db } from '@config/database';

export class AnalyticsService {
  async getDashboard(userId: string) {
    const stats = await db.queryOne(
      `SELECT 
        COUNT(*) as total_calls,
        AVG(EXTRACT(EPOCH FROM (ended_at - started_at))) / 60 as avg_duration,
        COUNT(*) FILTER (WHERE DATE(ended_at) = CURRENT_DATE) as today_calls
      FROM calls WHERE (initiator_id = $1 OR receiver_id = $1) AND status = 'ended'`,
      [userId]
    );

    return {
      totalCalls: parseInt(stats?.total_calls || 0),
      averageCallDuration: Math.round(stats?.avg_duration || 0),
      todayCalls: parseInt(stats?.today_calls || 0),
      fluencyScore: 0,
      weeklyTrend: [],
      weakAreas: [],
      badges: [],
    };
  }
}
