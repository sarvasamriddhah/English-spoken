import React, { useState, useRef, useEffect } from 'react';
import { Card, Button, Space, Tag, message, Spin, Switch, Row, Col } from 'antd';
import { PhoneOutlined, PhoneSlashOutlined, LoadingOutlined } from '@ant-design/icons';
import { useAppSelector } from '@hooks/useStore';
import api from '@services/api';
import './CallInterface.css';

const CallInterface: React.FC = () => {
  const [callActive, setCallActive] = useState(false);
  const [incognito, setIncognito] = useState(false);
  const [callDuration, setCallDuration] = useState(0);
  const [loading, setLoading] = useState(false);
  const localAudioRef = useRef<HTMLAudioElement>(null);
  const remoteAudioRef = useRef<HTMLAudioElement>(null);
  const durationIntervalRef = useRef<NodeJS.Timer | null>(null);

  const { user } = useAppSelector((state) => state.auth);

  const startCall = async () => {
    setLoading(true);
    try {
      const response = await api.post('/calls/initiate', { incognito });
      setCallActive(true);
      message.success('Call initiated, waiting for connection...');

      // Start timer
      durationIntervalRef.current = setInterval(() => {
        setCallDuration((prev) => prev + 1);
      }, 1000);
    } catch (error: any) {
      message.error(error.response?.data?.error?.message || 'Failed to start call');
    } finally {
      setLoading(false);
    }
  };

  const endCall = async () => {
    setLoading(true);
    try {
      // End call API
      setCallActive(false);
      if (durationIntervalRef.current) {
        clearInterval(durationIntervalRef.current);
      }
      message.success('Call ended');
    } catch (error: any) {
      message.error('Failed to end call');
    } finally {
      setLoading(false);
    }
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div>
      <h1>1:1 English Conversation</h1>

      <Row gutter={[16, 16]} style={{ marginTop: '24px' }}>
        <Col xs={24} lg={12}>
          <Card title="Call Settings">
            <Space direction="vertical" style={{ width: '100%' }}>
              <div>
                <label>Incognito Mode (Anonymous)</label>
                <Switch
                  checked={incognito}
                  onChange={setIncognito}
                  disabled={callActive}
                  style={{ marginLeft: '12px' }}
                />
              </div>

              {incognito && (
                <Tag color="blue">Your identity will remain anonymous during this call</Tag>
              )}

              <div>
                <p>Proficiency Level: <Tag>{user?.proficiencyLevel}</Tag></p>
              </div>
            </Space>
          </Card>
        </Col>

        <Col xs={24} lg={12}>
          <Card title="Call Status">
            {callActive ? (
              <Space direction="vertical" style={{ width: '100%' }}
              >
                <Tag color="green" icon={<LoadingOutlined />}>
                  Call Active
                </Tag>
                <p>Duration: <strong>{formatDuration(callDuration)}</strong></p>
              </Space>
            ) : (
              <Tag color="default">Not in a call</Tag>
            )}
          </Card>
        </Col>
      </Row>

      <Card style={{ marginTop: '24px' }}>
        <Space>
          <Button
            type="primary"
            icon={<PhoneOutlined />}
            size="large"
            onClick={startCall}
            loading={loading}
            disabled={callActive}
          >
            Start Call
          </Button>

          <Button
            danger
            icon={<PhoneSlashOutlined />}
            size="large"
            onClick={endCall}
            loading={loading}
            disabled={!callActive}
          >
            End Call
          </Button>
        </Space>
      </Card>

      <audio ref={localAudioRef} style={{ display: 'none' }} />
      <audio ref={remoteAudioRef} style={{ display: 'none' }} />
    </div>
  );
};

export default CallInterface;
