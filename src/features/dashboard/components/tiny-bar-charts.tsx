import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

export const TinyBarChartsComponent = ({ data, color }: { data: { name: string; count: number }[]; color: string }) => {
  return (
    <ResponsiveContainer width="100%" height={250}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="count" fill={color} barSize={100} />
      </BarChart>
    </ResponsiveContainer>
  );
};
