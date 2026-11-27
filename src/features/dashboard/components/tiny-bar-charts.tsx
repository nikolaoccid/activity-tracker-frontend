import { Bar } from 'recharts';

import { BarChartFrame } from './bar-chart-frame.tsx';

export const TinyBarChartsComponent = ({ data, color }: { data: { name: string; count: number }[]; color: string }) => (
  <BarChartFrame data={data}>
    <Bar dataKey="count" fill={color} barSize={100} />
  </BarChartFrame>
);
