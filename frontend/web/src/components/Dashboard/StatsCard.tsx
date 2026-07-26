import React from 'react';
import { Card, Statistic, Row, Col } from 'antd';
import { ArrowUpOutlined } from '@ant-design/icons';

interface StatItem {
  title: string;
  value: number | string;
  suffix?: string;
  icon?: React.ReactNode;
  trend?: number;
}

interface StatsCardProps {
  stats: StatItem[];
}

export const StatsCard: React.FC<StatsCardProps> = ({ stats }) => {
  return (
    <Row gutter={16}>
      {stats.map((stat, index) => (
        <Col xs={24} sm={12} lg={6} key={index}>
          <Card>
            <Statistic
              title={stat.title}
              value={stat.value}
              suffix={stat.suffix}
              prefix={stat.icon}
              valueStyle={{ color: '#1890ff' }}
              suffix={
                stat.trend ? (
                  <span style={{ color: '#52c41a' }}>
                    <ArrowUpOutlined /> {stat.trend}%
                  </span>
                ) : null
              }
            />
          </Card>
        </Col>
      ))}
    </Row>
  );
};
