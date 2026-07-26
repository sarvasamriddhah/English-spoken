import React, { useEffect, useState } from 'react';
import { Table, Card, Tag, Avatar, Spin, message } from 'antd';
import { api } from '@services/api';
import { TrophyOutlined } from '@ant-design/icons';

interface LeaderboardEntry {
  rank: number;
  userId: string;
  name: string;
  fluencyScore: number;
  totalCalls: number;
}

export const LeaderboardView: React.FC = () => {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const fetchLeaderboard = async () => {
    try {
      const response = await api.get('/premium/leaderboard/top?limit=50');
      setLeaderboard(response.data.data);
    } catch (error) {
      console.error('Failed to fetch leaderboard:', error);
      message.error('Failed to load leaderboard');
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    {
      title: 'Rank',
      dataIndex: 'rank',
      key: 'rank',
      width: 80,
      render: (rank: number) => {
        const medal = rank === 1 ? '🥇' : rank === 2 ? '🥈' : rank === 3 ? '🥉' : `#${rank}`;
        return <span style={{ fontSize: 16 }}>{medal}</span>;
      },
    },
    {
      title: 'User',
      dataIndex: 'name',
      key: 'name',
      render: (name: string, record: LeaderboardEntry) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Avatar>{name.charAt(0).toUpperCase()}</Avatar>
          <span>{name}</span>
        </div>
      ),
    },
    {
      title: 'Fluency Score',
      dataIndex: 'fluencyScore',
      key: 'fluencyScore',
      render: (score: number) => (
        <Tag color={score > 80 ? 'green' : score > 60 ? 'blue' : 'orange'}>
          {score}
        </Tag>
      ),
    },
    {
      title: 'Total Calls',
      dataIndex: 'totalCalls',
      key: 'totalCalls',
    },
  ];

  if (loading) {
    return <Spin size="large" tip="Loading leaderboard..." />;
  }

  return (
    <Card title={<><TrophyOutlined /> Global Leaderboard</>}>
      <Table
        columns={columns}
        dataSource={leaderboard}
        pagination={{ pageSize: 20 }}
        rowKey="userId"
      />
    </Card>
  );
};
