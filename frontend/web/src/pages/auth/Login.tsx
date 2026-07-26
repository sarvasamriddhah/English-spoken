import React, { useState } from 'react';
import { Form, Input, Button, Card, message, Spin } from 'antd';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '@hooks/useStore';
import { loginUser } from '@store/slices/authSlice';
import api from '@services/api';
import './Auth.css';

const Login: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const onFinish = async (values: any) => {
    setLoading(true);
    try {
      const response = await api.post('/auth/login', values);
      const { token, refreshToken, user } = response.data.data;

      dispatch(
        loginUser({
          token,
          refreshToken,
          user,
        })
      );

      message.success('Login successful!');
      navigate('/');
    } catch (error: any) {
      message.error(error.response?.data?.error?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <Card title="Login" style={{ width: 400 }}>
        <Form onFinish={onFinish} layout="vertical">
          <Form.Item name="email" label="Email" rules={[{ required: true, type: 'email' }]}>
            <Input placeholder="your@email.com" />
          </Form.Item>

          <Form.Item name="password" label="Password" rules={[{ required: true }]}>
            <Input.Password placeholder="Your password" />
          </Form.Item>

          <Button type="primary" htmlType="submit" block loading={loading}>
            Login
          </Button>
        </Form>

        <p style={{ textAlign: 'center', marginTop: '16px' }}>
          Don't have an account?{' '}
          <a onClick={() => navigate('/register')}>Register here</a>
        </p>
      </Card>
    </div>
  );
};

export default Login;
