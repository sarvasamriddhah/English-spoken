import React, { useState, useRef, useEffect } from 'react';
import { Input, Button, Card, List, Spin, Avatar, Space, Select, message } from 'antd';
import { SendOutlined, RobotOutlined } from '@ant-design/icons';
import { api } from '@services/api';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const SCENARIOS = [
  { value: 'job_interview', label: '💼 Job Interview' },
  { value: 'restaurant', label: '🍽️ Restaurant' },
  { value: 'hotel', label: '🏨 Hotel' },
  { value: 'customer_service', label: '💬 Customer Service' },
];

export const AIChat: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(false);
  const [scenario, setScenario] = useState('job_interview');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      role: 'user',
      content: inputValue,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setLoading(true);

    try {
      // Send to backend for AI response
      const response = await api.post('/ai-practice/message', {
        scenario,
        userMessage: inputValue,
        conversationHistory: messages,
      });

      const assistantMessage: Message = {
        role: 'assistant',
        content: response.data.data.response,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Failed to get AI response:', error);
      message.error('Failed to get response');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card title={<><RobotOutlined /> AI Practice Assistant</>}>
      <div style={{ marginBottom: 16 }}>
        <Select
          value={scenario}
          onChange={setScenario}
          style={{ width: '100%' }}
          options={SCENARIOS}
          placeholder="Choose a scenario"
        />
      </div>

      <div
        style={{
          border: '1px solid #d9d9d9',
          borderRadius: 8,
          height: 400,
          overflowY: 'auto',
          padding: 16,
          marginBottom: 16,
          backgroundColor: '#fafafa',
        }}
      >
        <List
          dataSource={messages}
          renderItem={(message) => (
            <div
              style={{
                marginBottom: 12,
                display: 'flex',
                justifyContent: message.role === 'user' ? 'flex-end' : 'flex-start',
              }}
            >
              <div
                style={{
                  maxWidth: '70%',
                  backgroundColor:
                    message.role === 'user' ? '#1890ff' : '#f0f0f0',
                  color: message.role === 'user' ? 'white' : 'black',
                  padding: '8px 12px',
                  borderRadius: 8,
                }}
              >
                {message.content}
              </div>
            </div>
          )}
        />
        <div ref={messagesEndRef} />
      </div>

      <Space style={{ width: '100%', gap: 8 }}>
        <Input
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onPressEnter={handleSendMessage}
          placeholder="Type your message..."
          disabled={loading}
        />
        <Button
          type="primary"
          icon={<SendOutlined />}
          onClick={handleSendMessage}
          loading={loading}
        />
      </Space>
    </Card>
  );
};
