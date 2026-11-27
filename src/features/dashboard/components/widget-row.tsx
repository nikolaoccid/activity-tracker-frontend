import { WidgetSpec } from '../model/widgets.ts';
import { Row } from './dashboard-layout.styles.ts';
import { DashboardSingleWidget } from './dashboard-single-widget.tsx';

/** A row of stat cards. */
export function WidgetRow({ widgets }: { widgets: WidgetSpec[] }) {
  return (
    <Row>
      {widgets.map((widget) => (
        <DashboardSingleWidget key={widget.title} {...widget} />
      ))}
    </Row>
  );
}
