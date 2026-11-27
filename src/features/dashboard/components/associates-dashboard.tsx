import { useTranslation } from 'react-i18next';

import { useSelectedSchoolYear } from '../../school-year';
import { useAssociateStatistics, useProjectUserStatistics } from '../hooks/use-statistics.ts';
import { associatesTabColumns } from '../model/category-columns.ts';
import { associatesTabWidgets } from '../model/widgets.ts';
import { CategoryStatsTable } from './category-stats-table.tsx';
import { Container, Row } from './dashboard-layout.styles.ts';
import { WidgetRow } from './widget-row.tsx';
export function AssociatesDashboard({ show }: { show: boolean }) {
  const { t } = useTranslation();
  const { data: schoolYear } = useSelectedSchoolYear();
  const { data: associateStatistics } = useAssociateStatistics(schoolYear ? schoolYear?.id : 0);
  const { data: users } = useProjectUserStatistics(schoolYear ? schoolYear?.id : 0);

  return (
    <Container show={show}>
      <WidgetRow widgets={associatesTabWidgets({ t, users, associates: associateStatistics })} />
      <Row>
        <CategoryStatsTable data={associateStatistics ?? []} columns={associatesTabColumns} />
      </Row>
    </Container>
  );
}
