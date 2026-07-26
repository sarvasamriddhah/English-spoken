import React, { useEffect, useRef, useState } from 'react';
import { Card, Button, Space, Avatar, Tag, Row, Col, Spin, message } from 'antd';
import { PhoneOutlined, PhoneOffOutlined, VideoCameraOutlined } from '@ant-design/icons';
import { WebRTCManager } from './WebRTCManager';
import styles from './CallInterface.module.css';

interface CallInterfaceProps {
  callId: string;
  partnerId: string;
  partnerName: string;
  onCallEnd: () => void;
}

export const CallInterface: React.FC<CallInterfaceProps> = ({
  callId,
  partnerId,
  partnerName,
  onCallEnd,
}) => {
  const [callStarted, setCallStarted] = useState(false);
  const [connectionState, setConnectionState] = useState('connecting');
  const [duration, setDuration] = useState(0);
  const [loading, setLoading] = useState(true);

  const localVideoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);
  const webrtcManagerRef = useRef<WebRTCManager | null>(null);
  const durationIntervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const initializeCall = async () => {
      try {
        const manager = new WebRTCManager();
        webrtcManagerRef.current = manager;

        manager.onLocalStreamReceived((stream) => {
          if (localVideoRef.current) {
            localVideoRef.current.srcObject = stream;
          }
        });

        manager.onRemoteStreamReceived((stream) => {
          if (remoteVideoRef.current) {
            remoteVideoRef.current.srcObject = stream;
          }
        });

        manager.onConnectionStateChanged((state) => {
          setConnectionState(state);
          if (state === 'connected' || state === 'completed') {
            setCallStarted(true);
            message.success('Connected!');
          }
        });

        manager.onErrorOccurred((error) => {
          console.error('WebRTC Error:', error);
          message.error('Connection error');
        });

        await manager.initialize();
        setLoading(false)
      } catch (error) {
        console.error('Failed to initialize call:', error);
        message.error('Failed to initialize call');
        setLoading(false);
      }
    };

    initializeCall();

    return () => {
      if (webrtcManagerRef.current) {
        webrtcManagerRef.current.close();
      }
    };
  }, [callId]);

  useEffect(() => {
    if (callStarted && !durationIntervalRef.current) {
      durationIntervalRef.current = setInterval(() => {
        setDuration((prev) => prev + 1);
      }, 1000);
    }

    return () => {
      if (durationIntervalRef.current) {
        clearInterval(durationIntervalRef.current);
      }
    };
  }, [callStarted]);

  const handleEndCall = async () => {
    if (webrtcManagerRef.current) {
      await webrtcManagerRef.current.close();
    }
    if (durationIntervalRef.current) {
      clearInterval(durationIntervalRef.current);
    }
    onCallEnd();
  };

  const formatDuration = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    return `${hours.toString().padStart(2, '0')}:${minutes
      .toString()
      .padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  if (loading) {
    return (
      <Card className={styles.loadingContainer}>
        <Spin size="large" tip="Initializing call..." />
      </Card>
    );
  }

  return (
    <Card className={styles.callInterface}>
      <Row gutter={16}>
        <Col xs={24} md={12}>
          <div className={styles.videoContainer}>
            <video
              ref={remoteVideoRef}
              className={styles.video}
              autoPlay
              playsInline
            />
            <div className={styles.videoLabel}>
              <Avatar size={48}>{partnerName.charAt(0)}</Avatar>
              <span>{partnerName}</span>
            </div>
          </div>
        </Col>

        <Col xs={24} md={12}>
          <div className={styles.videoContainer}>
            <video
              ref={localVideoRef}
              className={styles.video}
              autoPlay
              playsInline
              muted
            />
            <div className={styles.videoLabel}>
              <Tag color="blue">You</Tag>
            </div>
          </div>
        </Col>
      </Row>

      <div className={styles.controlPanel}>
        <div className={styles.info}>
          <span>Duration: {formatDuration(duration)}</span>
          <Tag color={connectionState === 'connected' ? 'green' : 'orange'}>
            {connectionState}
          </Tag>
        </div>

        <Space>
          <Button
            type="primary"
            size="large"
            icon={<VideoCameraOutlined />}
            disabled={!callStarted}
          >
            Video
          </Button>
          <Button
            type="primary"
            size="large"
            disabled={!callStarted}
          >
            Audio
          </Button>
          <Button
            danger
            size="large"
            icon={<PhoneOffOutlined />}
            onClick={handleEndCall}
          >
            End Call
          </Button>
        </Space>
      </div>
    </Card>
  );
};
