import React from 'react';
import { Layout, Menu, Avatar } from 'antd';
import {
  PhoneOutlined,
  TeamOutlined,
  BarChartOutlined,
  UserOutlined,
  BookOutlined,
  LogoutOutlined,
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch } from '@hooks/useStore';
import { logout } from '@store/slices/authSlice';

const Sidebar: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const menuItems = [
    {
      key: '/',
      icon: <BarChartOutlined />,
      label: 'Dashboard',
      onClick: () => navigate('/'),
    },
    {
      key: '/call',
      icon: <PhoneOutlined />,
      label: '1:1 Call',
      onClick: () => navigate('/call'),
    },
    {
      key: '/voice-clubs',
      icon: <TeamOutlined />,
      label: 'Voice Clubs',
      onClick: () => navigate('/voice-clubs'),
    },
    {
      key: '/ai-practice',
      icon: <BookOutlined />,
      label: 'AI Practice',
      onClick: () => navigate('/ai-practice'),
    },
    {
      key: '/analytics',
      icon: <BarChartOutlined />,
      label: 'Analytics',
      onClick: () => navigate('/analytics'),
    },
    {
      key: '/profile',
      icon: <UserOutlined />,
      label: 'Profile',
      onClick: () => navigate('/profile'),
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: 'Logout',
      onClick: handleLogout,
    },
  ];

  return (
    <Layout.Sider breakpoint="lg" collapsedWidth={0}>
      <div style={{ padding: '16px', color: 'white', fontSize: '18px', fontWeight: 'bold' }}>
        EF Platform
      </div>
      <Menu theme="dark" defaultSelectedKeys={['/']} items={menuItems} />
    </Layout.Sider>
  );
};

export default Sidebar;
