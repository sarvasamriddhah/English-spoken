import React, { useEffect, useState } from 'react';
import { Badge, Dropdown, Button, List, Empty, Spin, message, Divider } from 'antd';
import { BellOutlined, DeleteOutlined, CheckOutlined } from '@ant-design/icons';
import { api } from '@services/api';
import styles from './NotificationCenter.module.css';

interface Notification {
  id: string;
  type: string;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export const NotificationCenter: React.FC = () => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 10000);
    return () => clearInterval(interval);
  }, []);

  const fetchNotifications = async () => {
    try {
      const response = await api.get('/notifications');
      setNotifications(response.data.data);
      setUnreadCount(response.data.data.filter((n: Notification) => !n.isRead).length);
    } catch (error) {
      console.error('Failed to fetch notifications:', error);
    }
  };

  const handleMarkAsRead = async (notificationId: string) => {
    try {
      await api.put(`/notifications/${notificationId}/read`);
      fetchNotifications();
    } catch (error) {
      console.error('Failed to mark notification as read:', error);
      message.error('Failed to update notification');
    }
  };

  const menu = (
    <div className={styles.dropdown}>
      <Spin spinning={loading}>
        {notifications.length === 0 ? (
          <Empty description="No notifications" />
        ) : (
          <List
            dataSource={notifications}
            renderItem={(notification) => (
              <List.Item
                key={notification.id}
                className={notification.isRead ? '' : styles.unread}
              >
                <div style={{ flex: 1 }}>
                  <h4 style={{ margin: 0 }}>{notification.title}</h4>
                  <p style={{ margin: '4px 0', fontSize: 12, color: '#666' }}>
                    {notification.message}
                  </p>
                </div>
                {!notification.isRead && (
                  <Button
                    type="text"
                    size="small"
                    icon={<CheckOutlined />}
                    onClick={() => handleMarkAsRead(notification.id)}
                  />
                )}
              </List.Item>
            )}
          />
        )}
      </Spin>
    </div>
  );

  return (
    <Dropdown overlay={menu} placement="bottomRight" trigger={['click']}>
      <Badge count={unreadCount} color="#ff4d4f">
        <Button
          type="text"
          size="large"
          icon={<BellOutlined style={{ fontSize: 18 }} />}
        />
      </Badge>
    </Dropdown>
  );
};
