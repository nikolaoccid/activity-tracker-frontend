import { useTranslation } from 'react-i18next';

import { CenterContent, PageContainer } from '../../../shared/ui/common-styles.ts';
import { useSelectedSchoolYear } from '../../school-year';
import { Submenu } from '../../shell';
import { ResponsiveTableComponent } from '../components/responsive-table-component.tsx';
import { SmallBanner } from '../components/small-banner.tsx';
import { RowCenteredWithGap, UserStatisticsSection } from '../components/user-statistics-section.tsx';
import { useAssociateStatistics, useProjectUserStatistics } from '../hooks/use-statistics.ts';

export const Statistics = () => {
  const { t } = useTranslation();
  const { data: schoolYear } = useSelectedSchoolYear();
  const { data: associateStatistics } = useAssociateStatistics(schoolYear?.id ?? 0);
  const { data: users } = useProjectUserStatistics(schoolYear?.id ?? 0);
  const years = `${schoolYear?.startYear ?? ''} / ${schoolYear?.endYear ?? ''}`;

  return (
    <PageContainer as="main">
      <CenterContent>
        <Submenu />
        <h1>
          {t('Users statistics')} {years}
        </h1>
        <UserStatisticsSection users={users} />
        <h1>
          {t('Associates statistics')} {years}
        </h1>
        <RowCenteredWithGap>
          {associateStatistics && (
            <SmallBanner text={t('Total project associates')} count={associateStatistics[0]?.totalAssociates} />
          )}
          {users && <SmallBanner text={t('Total activities')} count={users.totalActivities} />}
        </RowCenteredWithGap>
        <h2>{t('Associates by categories')}</h2>
        {associateStatistics && <ResponsiveTableComponent data={associateStatistics} />}
      </CenterContent>
    </PageContainer>
  );
};
