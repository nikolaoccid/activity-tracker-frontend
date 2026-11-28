import styled from '@emotion/styled';

import { WidgetSpec } from '../model/widgets.ts';
import { Row } from './dashboard-layout.styles.ts';
import { DashboardSingleWidget } from './dashboard-single-widget.tsx';

/** Cards wrap onto a second line instead of pushing the page sideways (tablets, unfolded foldables). */
const CardRow = styled(Row)`
  flex-wrap: wrap;
`;

/** A row of stat cards. */
export function WidgetRow({ widgets }: { widgets: WidgetSpec[] }) {
  return (
    <CardRow>
      {widgets.map((widget) => (
        <DashboardSingleWidget key={widget.title} {...widget} />
      ))}
    </CardRow>
  );
}
