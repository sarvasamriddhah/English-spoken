import React, { ReactNode } from 'react';
import { Layout as AntLayout } from 'antd';
import Sidebar from './Sidebar';
import Header from './Header';
import './Layout.css';

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <AntLayout style={{ minHeight: '100vh' }}>
      <Sidebar />
      <AntLayout>
        <Header />
        <AntLayout.Content style={{ padding: '24px' }}>
          {children}
        </AntLayout.Content>
      </AntLayout>
    </AntLayout>
  );
};

export default Layout;
