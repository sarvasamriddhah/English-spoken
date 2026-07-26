import React, { useState } from 'react';
import { Form, Input, Button, Card, message, Select } from 'antd';
import { useNavigate } from 'react-router-dom';
import api from '@services/api';
import './Auth.css';

const Register: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onFinish = async (values: any) => {
    setLoading(true);
    try {
      const response = await api.post('/auth/register', values);
      message.success('Registration successful! Logging you in...');
      navigate('/login');
    } catch (error: any) {
      message.error(error.response?.data?.error?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <Card title="Register" style={{ width: 400 }}>
        <Form onFinish={onFinish} layout="vertical">
          <Form.Item name="name" label="Full Name" rules={[{ required: true }]}>
            <Input placeholder="John Doe" />
          </Form.Item>

          <Form.Item name="email" label="Email" rules={[{ required: true, type: 'email' }]}>
            <Input placeholder="your@email.com" />
          </Form.Item>

          <Form.Item name="password" label="Password" rules={[{ required: true, min: 6 }]}>
            <Input.Password placeholder="At least 6 characters" />
          </Form.Item>

          <Form.Item
            name="proficiencyLevel"
            label="Proficiency Level"
            rules={[{ required: true }]}
          >
            <Select placeholder="Select your level">
              <Select.Option value="beginner">Beginner (A1-A2)</Select.Option>
              <Select.Option value="intermediate">Intermediate (B1-B2)</Select.Option>
              <Select.Option value="advanced">Advanced (C1-C2)</Select.Option>
            </Select>
          </Form.Item>

          <Button type="primary" htmlType="submit" block loading={loading}>
            Register
          </Button>
        </Form>

        <p style={{ textAlign: 'center', marginTop: '16px' }}>
          Already have an account? <a onClick={() => navigate('/login')}>Login here</a>
        </p>
      </Card>
    </div>
  );
};

export default Register;
