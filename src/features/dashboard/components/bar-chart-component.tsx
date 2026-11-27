import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

export interface ActivityCounts {
  name: string;
  total: number;
  active: number;
}

interface BarChartProps {
  data: ActivityCounts[];
  totalLabel: string;
  activeLabel: string;
}

export const BarChartComponent = ({ data, totalLabel, activeLabel }: BarChartProps) => {
  return (
    <ResponsiveContainer width="100%" height={250}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="total" name={totalLabel} fill="#8884d8" />
        <Bar dataKey="active" name={activeLabel} fill="#82ca9d" />
      </BarChart>
    </ResponsiveContainer>
  );
};
