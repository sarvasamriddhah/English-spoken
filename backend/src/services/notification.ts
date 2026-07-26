import { db } from '@config/database';
import { AppError } from '@middleware/errorHandler';

export class NotificationService {
  async createNotification(
    userId: string,
    type: string,
    title: string,
    message: string,
    data?: any
  ): Promise<void> {
    try {
      // Store in database for persistent storage
      await db.query(
        `INSERT INTO notifications (id, user_id, type, title, message, data, created_at) 
         VALUES ($1, $2, $3, $4, $5, $6, NOW())`,
        [uuid(), userId, type, title, message, JSON.stringify(data)]
      );

      // Send real-time notification via WebSocket (handled by socket.io)
    } catch (error) {
      console.error('Notification creation error:', error);
    }
  }

  async getNotifications(userId: string, limit: number = 20): Promise<any[]> {
    try {
      const notifications = await db.queryMany(
        `SELECT * FROM notifications WHERE user_id = $1 ORDER BY created_at DESC LIMIT $2`,
        [userId, limit]
      );
      return notifications;
    } catch (error) {
      console.error('Error fetching notifications:', error);
      return [];
    }
  }

  async markAsRead(notificationId: string): Promise<void> {
    try {
      await db.query(`UPDATE notifications SET is_read = true WHERE id = $1`, [notificationId]);
    } catch (error) {
      console.error('Error marking notification as read:', error);
    }
  }

  async sendCallNotification(recipientId: string, callerId: string, callerName: string): Promise<void> {
    await this.createNotification(
      recipientId,
      'call_request',
      'Incoming Call',
      `${callerName} is calling you`,
      { callerId }
    );
  }

  async sendAchievementNotification(
    userId: string,
    badgeName: string,
    description: string
  ): Promise<void> {
    await this.createNotification(
      userId,
      'achievement',
      'Achievement Unlocked! 🎉',
      description,
      { badge: badgeName }
    );
  }

  async sendMatchFoundNotification(userId: string, partnerName: string): Promise<void> {
    await this.createNotification(
      userId,
      'match_found',
      'Match Found!',
      `You matched with ${partnerName}`,
      { partnerName }
    );
  }
}

import { v4 as uuid } from 'uuid';
export const notificationService = new NotificationService();
