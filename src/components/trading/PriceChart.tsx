import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Card from '../ui/Card';

interface PriceChartProps {
  data?: Array<{ time: string; price: number }>;
  title?: string;
}

export default function PriceChart({ data, title = 'Price Chart' }: PriceChartProps) {
  // Mock data if none provided
  const chartData = data || [
    { time: '00:00', price: 100 },
    { time: '04:00', price: 110 },
    { time: '08:00', price: 105 },
    { time: '12:00', price: 120 },
    { time: '16:00', price: 115 },
    { time: '20:00', price: 130 },
    { time: '24:00', price: 125 },
  ];

  return (
    <Card>
      <h3 className="text-lg font-bold text-white mb-4">{title}</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
          <XAxis 
            dataKey="time" 
            stroke="#94a3b8" 
            style={{ fontSize: '12px' }}
          />
          <YAxis 
            stroke="#94a3b8" 
            style={{ fontSize: '12px' }}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#1e293b', 
              border: '1px solid #334155',
              borderRadius: '8px'
            }}
            labelStyle={{ color: '#94a3b8' }}
          />
          <Line 
            type="monotone" 
            dataKey="price" 
            stroke="#8b5cf6" 
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  );
}