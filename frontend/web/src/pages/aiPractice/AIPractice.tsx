import React, { useState } from 'react';
import { Card, Form, Select, Button, message, Space, Spin } from 'antd';
import { useAppSelector } from '@hooks/useStore';
import api from '@services/api';

const AIPromise: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();
  const { user } = useAppSelector((state) => state.auth);

  const scenarios = [
    { label: 'Job Interview', value: 'job_interview' },
    { label: 'Restaurant', value: 'restaurant' },
    { label: 'Hotel Booking', value: 'hotel' },
    { label: 'Customer Service', value: 'customer_service' },
  ];

  const difficulties = [
    { label: 'Beginner', value: 'beginner' },
    { label: 'Intermediate', value: 'intermediate' },
    { label: 'Advanced', value: 'advanced' },
  ];

  const onFinish = async (values: any) => {
    setLoading(true);
    try {
      const response = await api.post('/ai-practice/start', values);
      message.success('Practice session started!');
      // Navigate to practice interface
    } catch (error: any) {
      message.error(error.response?.data?.error?.message || 'Failed to start session');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1>AI Speaking Practice</h1>
      <p>Practice English conversations with AI-powered feedback</p>

      <Card style={{ maxWidth: 600, marginTop: '24px' }}>
        <Form form={form} layout="vertical" onFinish={onFinish}>
          <Form.Item name="scenario" label="Scenario" rules={[{ required: true }]}>
            <Select placeholder="Select a scenario">
              {scenarios.map((s) => (
                <Select.Option key={s.value} value={s.value}>
                  {s.label}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item name="difficulty" label="Difficulty" rules={[{ required: true }]}>
            <Select placeholder="Select difficulty">
              {difficulties.map((d) => (
                <Select.Option key={d.value} value={d.value}>
                  {d.label}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" loading={loading} block>
              Start Practice Session
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default AIPromise;
