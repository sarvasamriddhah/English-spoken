import React, { useState, useEffect } from 'react';
import { Card, Form, Input, Select, Button, message, Space, Spin } from 'antd';
import { useAppSelector } from '@hooks/useStore';
import api from '@services/api';

const Profile: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [form] = Form.useForm();
  const { user } = useAppSelector((state) => state.auth);

  useEffect(() => {
    if (user) {
      form.setFieldsValue({
        name: user.name,
        email: user.email,
        proficiencyLevel: user.proficiencyLevel,
      });
      setLoading(false);
    }
  }, [user, form]);

  const onFinish = async (values: any) => {
    try {
      await api.put('/users/me', values);
      message.success('Profile updated successfully!');
    } catch (error: any) {
      message.error(error.response?.data?.error?.message || 'Failed to update profile');
    }
  };

  if (loading) return <Spin />;

  return (
    <div>
      <h1>My Profile</h1>

      <Card style={{ maxWidth: 600, marginTop: '24px' }}>
        <Form form={form} layout="vertical" onFinish={onFinish}>
          <Form.Item name="name" label="Full Name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item name="email" label="Email">
            <Input disabled />
          </Form.Item>

          <Form.Item name="proficiencyLevel" label="Proficiency Level">
            <Select>
              <Select.Option value="beginner">Beginner (A1-A2)</Select.Option>
              <Select.Option value="intermediate">Intermediate (B1-B2)</Select.Option>
              <Select.Option value="advanced">Advanced (C1-C2)</Select.Option>
            </Select>
          </Form.Item>

          <Form.Item>
            <Space>
              <Button type="primary" htmlType="submit">
                Save Changes
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default Profile;
