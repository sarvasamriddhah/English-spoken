import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Card } from 'antd';

interface FluencyData {
  date: string;
  score: number;
}

interface FluencyChartProps {
  data: FluencyData[];
  title?: string;
}

export const FluencyChart: React.FC<FluencyChartProps> = ({
  data,
  title = 'Fluency Progress',
}) => {
  return (
    <Card title={title} style={{ marginTop: 24 }}>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis domain={[0, 100]} />
          <Tooltip />
          <Legend />
          <Line
            type="monotone"
            dataKey="score"
            stroke="#1890ff"
            dot={{ fill: '#1890ff' }}
            activeDot={{ r: 8 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  );
};
