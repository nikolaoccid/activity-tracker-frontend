import React, { CSSProperties } from 'react';
import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';

import { colors } from '../../../shared/ui/theme.ts';

interface Data {
  name: string;
  value: number;
}

interface Props {
  data: Data[];
}

const visuallyHidden: CSSProperties = {
  position: 'absolute',
  width: 1,
  height: 1,
  overflow: 'hidden',
  clip: 'rect(0 0 0 0)',
  whiteSpace: 'nowrap',
  margin: 0,
  padding: 0,
};

const shuffleArray = <T,>(array: T[]) => {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
};

export const PieChartComponent: React.FC<Props> = ({ data }) => {
  const defaultColors = [
    colors.chartPurple,
    colors.chartGreen,
    colors.chartYellow,
    colors.chartBlue,
    colors.chartPink,
    colors.chartOrange,
  ];

  const sliceColors = shuffleArray([...defaultColors]);

  return (
    <>
      {/* The chart is a picture of the numbers; screen readers get the numbers themselves. */}
      <ul style={visuallyHidden}>
        {data.map((entry) => (
          <li key={entry.name}>
            {entry.name}: {entry.value}
          </li>
        ))}
      </ul>
      {/* inert also removes the chart's focusable surface from the tab order */}
      <div aria-hidden {...{ inert: '' }} style={{ flex: 1, minWidth: 280 }}>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie dataKey="value" data={data} cx="50%" cy="50%" outerRadius={65} label>
              {data.map((entry, index) => (
                <Cell key={entry.name} fill={sliceColors[index % sliceColors.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </>
  );
};
