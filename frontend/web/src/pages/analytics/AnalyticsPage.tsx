import React, { useState, useEffect } from 'react';
import { Card, Row, Col, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Spin } from 'recharts';
import { useAppSelector } from '@hooks/useStore';
import api from '@services/api';

const AnalyticsPage: React.FC = () => {
  const [analytics, setAnalytics] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAppSelector((state) => state.auth);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const response = await api.get('/analytics/dashboard');
      setAnalytics(response.data.data);
    } catch (error) {
      console.error('Failed to fetch analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Spin />;

  const sampleData = [
    { name: 'Week 1', fluency: 65, calls: 3 },
    { name: 'Week 2', fluency: 68, calls: 5 },
    { name: 'Week 3', fluency: 72, calls: 7 },
    { name: 'Week 4', fluency: 75, calls: 6 },
  ];

  return (
    <div>
      <h1>Your Analytics</h1>

      <Row gutter={[16, 16]} style={{ marginTop: '24px' }}>
        <Col xs={24}>
          <Card title="Fluency Progress">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={sampleData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="fluency" stroke="#8884d8" name="Fluency Score" />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: '24px' }}>
        <Col xs={24} lg={12}>
          <Card title="Statistics">
            <p>Total Calls: <strong>{analytics?.totalCalls || 0}</strong></p>
            <p>Average Duration: <strong>{analytics?.averageCallDuration || 0} min</strong></p>
            <p>Fluency Score: <strong>{analytics?.fluencyScore || 0}/100</strong></p>
          </Card>
        </Col>

        <Col xs={24} lg={12}>
          <Card title="Weak Areas">
            {analytics?.weakAreas && analytics.weakAreas.length > 0 ? (
              <ul>
                {analytics.weakAreas.map((area: string, index: number) => (
                  <li key={index}>{area}</li>
                ))}
              </ul>
            ) : (
              <p>No weak areas identified</p>
            )}
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default AnalyticsPage;
