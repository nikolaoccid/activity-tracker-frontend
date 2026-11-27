import { Bar, Legend } from 'recharts';

import { BarChartFrame } from './bar-chart-frame.tsx';

interface ActivityCounts {
  name: string;
  total: number;
  active: number;
}

interface BarChartProps {
  data: ActivityCounts[];
  totalLabel: string;
  activeLabel: string;
}

export const BarChartComponent = ({ data, totalLabel, activeLabel }: BarChartProps) => (
  <BarChartFrame data={data}>
    <Legend />
    <Bar dataKey="total" name={totalLabel} fill="#8884d8" />
    <Bar dataKey="active" name={activeLabel} fill="#82ca9d" />
  </BarChartFrame>
);
