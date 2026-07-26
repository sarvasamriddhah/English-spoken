import React, { useState } from 'react';
import { Card, Button, Space, Tag, Collapse, Audio } from 'antd';
import { AudioOutlined, CheckCircleOutlined } from '@ant-design/icons';

interface VocabularyItem {
  id: string;
  word: string;
  pronunciation: string;
  definition: string;
  partOfSpeech: string;
  example: string;
  synonyms: string[];
  audioUrl?: string;
}

interface VocabularyCardProps {
  item: VocabularyItem;
  onLearned?: (itemId: string) => void;
}

export const VocabularyCard: React.FC<VocabularyCardProps> = ({
  item,
  onLearned,
}) => {
  const [learned, setLearned] = useState(false);

  const handleMarkLearned = () => {
    setLearned(true);
    onLearned?.(item.id);
  };

  return (
    <Card
      style={{
        marginBottom: 16,
        opacity: learned ? 0.7 : 1,
        border: learned ? '2px solid green' : '1px solid #d9d9d9',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
        <div>
          <div style={{ marginBottom: 8 }}>
            <h3 style={{ margin: 0 }}>{item.word}</h3>
            <p style={{ color: '#666', margin: '4px 0' }}>
              /{item.pronunciation}/
            </p>
          </div>

          <Tag color="blue">{item.partOfSpeech}</Tag>

          <Collapse
            items={[
              {
                key: '1',
                label: 'Definition',
                children: <p>{item.definition}</p>,
              },
              {
                key: '2',
                label: 'Example',
                children: <p style={{ fontStyle: 'italic' }}>"{item.example}"</p>,
              },
              {
                key: '3',
                label: 'Synonyms',
                children: (
                  <div>
                    {item.synonyms.map((synonym) => (
                      <Tag key={synonym} style={{ marginRight: 8, marginBottom: 8 }}>
                        {synonym}
                      </Tag>
                    ))}
                  </div>
                ),
              },
            ]}
            style={{ marginTop: 12 }}
          />
        </div>

        <Space>
          {item.audioUrl && (
            <Button icon={<AudioOutlined />} type="primary" />
          )}
          <Button
            type={learned ? 'default' : 'primary'}
            icon={learned ? <CheckCircleOutlined /> : undefined}
            onClick={handleMarkLearned}
          >
            {learned ? 'Learned' : 'Mark Learned'}
          </Button>
        </Space>
      </div>
    </Card>
  );
};
