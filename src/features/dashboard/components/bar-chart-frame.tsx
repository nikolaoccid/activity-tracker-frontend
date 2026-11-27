import { ReactNode } from 'react';
import { BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

/** Responsive bar chart with the shared grid, axes (category on x, `name` field) and tooltip; pass the <Bar>s as children. */
export function BarChartFrame({ data, children }: { data: object[]; children: ReactNode }) {
  return (
    <ResponsiveContainer width="100%" height={250}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        {children}
      </BarChart>
    </ResponsiveContainer>
  );
}
