import React, { useState } from 'react';
import { Card, Button, Row, Col, Tag, Divider, message, Spin, Space } from 'antd';
import { CheckCircleOutlined, ArrowRightOutlined } from '@ant-design/icons';
import { api } from '@services/api';

const PLANS = [
  {
    name: 'Free',
    price: '$0',
    period: '/month',
    features: [
      '3 calls per day',
      'Basic vocabulary access',
      'AI practice (limited)',
      'Community leaderboard',
    ],
    tier: 'free',
    highlighted: false,
  },
  {
    name: 'Premium',
    price: '$9.99',
    period: '/month',
    features: [
      'Unlimited calls',
      'Advanced vocabulary',
      'AI practice (unlimited)',
      'Priority matching',
      'Detailed analytics',
      'Ad-free experience',
    ],
    tier: 'premium',
    highlighted: true,
  },
  {
    name: 'Pro',
    price: '$19.99',
    period: '/month',
    features: [
      'Everything in Premium',
      'Native speaker matching',
      'Personal mentor',
      'Custom learning plans',
      'Certificate of completion',
      '24/7 support',
    ],
    tier: 'pro',
    highlighted: false,
  },
];

export const SubscriptionPage: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  const handleSubscribe = async (tier: string) => {
    if (tier === 'free') {
      message.info('You are already on the free plan');
      return;
    }

    setLoading(true);
    setSelectedPlan(tier);

    try {
      // In production, integrate with Stripe
      const response = await api.post('/premium/create', {
        tier,
        paymentToken: 'mock_token', // Replace with actual Stripe token
      });

      message.success('Subscription successful!');
      // Redirect to dashboard
      window.location.href = '/dashboard';
    } catch (error) {
      console.error('Subscription failed:', error);
      message.error('Failed to subscribe');
    } finally {
      setLoading(false);
      setSelectedPlan(null);
    }
  };

  return (
    <div style={{ padding: '48px 24px', backgroundColor: '#f0f2f5', minHeight: '100vh' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <h1 style={{ textAlign: 'center', marginBottom: 48, fontSize: 32 }}>Choose Your Plan</h1>

        <Row gutter={[24, 24]} justify="center">
          {PLANS.map((plan) => (
            <Col key={plan.tier} xs={24} sm={24} md={8}>
              <Card
                style={{
                  borderRadius: 12,
                  border: plan.highlighted ? '2px solid #1890ff' : '1px solid #d9d9d9',
                  height: '100%',
                  position: 'relative',
                }}
              >
                {plan.highlighted && (
                  <Tag
                    color="blue"
                    style={{
                      position: 'absolute',
                      top: -12,
                      left: '50%',
                      transform: 'translateX(-50%)',
                    }}
                  >
                    Most Popular
                  </Tag>
                )}

                <h2 style={{ textAlign: 'center', margin: '24px 0 8px 0' }}>{plan.name}</h2>
                <div style={{ textAlign: 'center', marginBottom: 24 }}>
                  <span style={{ fontSize: 28, fontWeight: 'bold' }}>{plan.price}</span>
                  <span style={{ color: '#666' }}>{plan.period}</span>
                </div>

                <Divider />

                <div style={{ marginBottom: 24 }}>
                  {plan.features.map((feature) => (
                    <div
                      key={feature}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        marginBottom: 12,
                        gap: 8,
                      }}
                    >
                      <CheckCircleOutlined style={{ color: '#52c41a', fontSize: 16 }} />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <Button
                  type={plan.highlighted ? 'primary' : 'default'}
                  size="large"
                  block
                  icon={<ArrowRightOutlined />}
                  onClick={() => handleSubscribe(plan.tier)}
                  loading={loading && selectedPlan === plan.tier}
                >
                  {plan.tier === 'free' ? 'Current Plan' : 'Get Started'}
                </Button>
              </Card>
            </Col>
          ))}
        </Row>
      </div>
    </div>
  );
};
