import styled from '@emotion/styled';
import { useTranslation } from 'react-i18next';

import { ProjectUserStatisticsResponse } from '../../../shared/api';
import { colors } from '../../../shared/ui/theme.ts';
import { RowContainer } from '../../shell';
import { BarChartComponent } from './bar-chart-component.tsx';
import { BigBanner } from './big-banner.tsx';
import { SmallBanner } from './small-banner.tsx';
import { TinyBarChartsComponent } from './tiny-bar-charts.tsx';
import { AgeGroupPie, GenderPie } from './user-pies.tsx';

export const RowCenteredWithGap = styled(RowContainer)`
  justify-content: center;
  gap: 10px;
`;

/** Everything the legacy statistics page shows about users: value, totals, gender, age, source, activities, basis. */
export function UserStatisticsSection({ users }: { users: ProjectUserStatisticsResponse | undefined }) {
  const { t } = useTranslation();
  return (
    <>
      {users && <BigBanner text={t('Estimated project value')} count={users.estimatedProjectValue} euro />}

      <RowCenteredWithGap>
        {users && <SmallBanner text={t('Total users')} count={users.totalUsers} />}
        {users && <SmallBanner text={t('Total activities')} count={users.totalActivities} />}
      </RowCenteredWithGap>
      <h2>{t('Users by gender and age')}</h2>
      <RowCenteredWithGap>
        {users && <GenderPie users={users} />}
        {users?.ageGroups && <AgeGroupPie users={users} />}
      </RowCenteredWithGap>
      <h2>{t('User source system')}</h2>
      {users && (
        <TinyBarChartsComponent
          data={[
            { name: t('Social welfare'), count: users.sourceSystems.czss },
            { name: t('Family center'), count: users.sourceSystems.obiteljskicentar },
          ]}
          color={colors.chartGreen}
        />
      )}

      <h2>{t('Users by activities')}</h2>
      {users && (
        <BarChartComponent
          totalLabel={t('Total activities')}
          activeLabel={t('Activities')}
          data={[
            { name: t('Active activities'), total: users.totalActivities, active: users.activeActivities },
            { name: t('Pending activities'), total: users.totalActivities, active: users.pendingActivities },
            { name: t('Inactive activities'), total: users.totalActivities, active: users.inactiveActivities },
          ]}
        />
      )}

      <h2>{t('Users by enrollment basis')}</h2>
      {users && (
        <TinyBarChartsComponent
          data={[
            { name: t('Direct enrollment'), count: users.protectionTypes.zmn },
            { name: t('Recommendation'), count: users.protectionTypes.preporuka },
            { name: t('Foster parents'), count: users.protectionTypes.udomiteljstvo },
          ]}
          color={colors.navy600}
        />
      )}
    </>
  );
}
