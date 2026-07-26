import React, { useEffect, useState } from 'react';
import { Card, Row, Col, Statistic, List, Empty, Spin } from 'antd';
import { PhoneOutlined, TeamOutlined, TrophyOutlined } from '@ant-design/icons';
import { useAppSelector } from '@hooks/useStore';
import api from '@services/api';

const Dashboard: React.FC = () => {
  const [dashboard, setDashboard] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAppSelector((state) => state.auth);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const response = await api.get('/analytics/dashboard');
      setDashboard(response.data.data);
    } catch (error) {
      console.error('Failed to fetch dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Spin />;

  return (
    <div>
      <h1>Welcome, {user?.name}! 👋</h1>

      <Row gutter={[16, 16]} style={{ marginTop: '24px' }}>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Total Calls"
              value={dashboard?.totalCalls || 0}
              prefix={<PhoneOutlined />}
            />
          </Card>
        </Col>

        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Avg Duration (min)"
              value={dashboard?.averageCallDuration || 0}
            />
          </Card>
        </Col>

        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Today's Calls"
              value={dashboard?.todayCalls || 0}
              prefix={<PhoneOutlined />}
            />
          </Card>
        </Col>

        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Fluency Score"
              value={dashboard?.fluencyScore || 0}
              suffix="/100"
              prefix={<TrophyOutlined />}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: '24px' }}>
        <Col xs={24} lg={12}>
          <Card title="Recent Activity">
            {dashboard?.recentCalls && dashboard.recentCalls.length > 0 ? (
              <List
                dataSource={dashboard.recentCalls}
                renderItem={(item: any) => (
                  <List.Item>
                    <List.Item.Meta title={`Call - ${item.duration}min`} />
                  </List.Item>
                )}
              />
            ) : (
              <Empty description="No recent activity" />
            )}
          </Card>
        </Col>

        <Col xs={24} lg={12}>
          <Card title="Quick Actions">
            <List
              dataSource={[
                { title: 'Start 1:1 Call', description: 'Connect with a learner' },
                { title: 'Join Voice Club', description: 'Group discussions' },
                { title: 'AI Practice', description: 'Practice with AI' },
              ]}
              renderItem={(item: any) => (
                <List.Item style={{ cursor: 'pointer', padding: '12px 0', borderBottom: '1px solid #f0f0f0' }}>
                  <List.Item.Meta
                    title={item.title}
                    description={item.description}
                  />
                </List.Item>
              )}
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;
