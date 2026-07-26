import React, { useState, useEffect } from 'react';
import { Card, List, Button, Space, Tag, Empty, Spin } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import api from '@services/api';

const VoiceClubs: React.FC = () => {
  const [clubs, setClubs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchClubs();
  }, []);

  const fetchClubs = async () => {
    try {
      const response = await api.get('/voice-clubs/active');
      setClubs(response.data.data || []);
    } catch (error) {
      console.error('Failed to fetch voice clubs:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Spin />;

  return (
    <div>
      <h1>Voice Clubs</h1>
      <p>Join group discussions and practice English with other learners</p>

      {clubs && clubs.length > 0 ? (
        <List
          dataSource={clubs}
          renderItem={(club: any) => (
            <List.Item key={club.id}>
              <Card style={{ width: '100%' }}>
                <Space direction="vertical" style={{ width: '100%' }}>
                  <h3>{club.title}</h3>
                  <p>{club.description}</p>
                  <Space>
                    <Tag color="blue">{club.topic}</Tag>
                    <Tag>Max {club.max_participants} participants</Tag>
                  </Space>
                  <Button type="primary">Join Club</Button>
                </Space>
              </Card>
            </List.Item>
          )}
        />
      ) : (
        <Empty description="No voice clubs available" />
      )}
    </div>
  );
};

export default VoiceClubs;
