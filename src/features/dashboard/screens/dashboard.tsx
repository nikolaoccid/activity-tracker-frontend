import styled from '@emotion/styled';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { DashboardHeader } from '../../shell';
import { ContentContainer, DashboardContainer } from '../../shell';
import { Navigation } from '../../shell';
import { AssociatesDashboard } from '../components/associates-dashboard.tsx';
import { DashboardNavigation } from '../components/dashboard-navigation.tsx';
import { Overview } from '../components/overview.tsx';
import { UsersDashboard } from '../components/users-dashboard.tsx';
import { navEnum } from '../model/dashboard-sections.ts';
const InnerContainer = styled.div`
  display: flex;
  flex-direction: column;
  padding: 25px;
  gap: 40px;
`;
export function Dashboard() {
  const [nav, setNav] = useState('overview');
  const { t } = useTranslation();
  return (
    <DashboardContainer>
      <Navigation />
      <ContentContainer>
        <DashboardHeader text={t('Dashboard')} />
        <InnerContainer>
          <DashboardNavigation setNav={setNav} nav={nav} />
          <Overview show={nav === navEnum.overview} />
          <UsersDashboard show={nav === navEnum.users} />
          <AssociatesDashboard show={nav === navEnum.associates} />
        </InnerContainer>
      </ContentContainer>
    </DashboardContainer>
  );
}
