import styled from '@emotion/styled';

import { media } from '../../../shared/ui/theme.ts';
import { WidgetSpec } from '../model/widgets.ts';
import { Row } from './dashboard-layout.styles.ts';
import { DashboardSingleWidget } from './dashboard-single-widget.tsx';

/** Cards wrap onto a second line on wide screens; on tablets and phones they sit two to a row instead of one long column. */
const CardRow = styled(Row)`
  flex-wrap: wrap;
  ${media.tablet} {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-items: stretch;
    gap: 12px;
    && > * {
      width: 100%;
      max-width: none;
    }
  }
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
