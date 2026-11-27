import { BounceLoader } from 'react-spinners';

import { BackButton } from '../../../shared/ui/back-button.tsx';
import { CenterContent, PageContainer, ProfileSubmenu } from '../../../shared/ui/common-styles.ts';
import { useSelectedSchoolYear } from '../../school-year';
import { Column, DashboardNavLink } from './nav-link.tsx';

export function Submenu() {
  const { data: schoolYear, isLoading: isLoadingSchoolYear } = useSelectedSchoolYear();
  if (isLoadingSchoolYear) {
    return (
      <PageContainer>
        <CenterContent>
          <BounceLoader color="#2196f3" />
        </CenterContent>
      </PageContainer>
    );
  }
  return (
    <ProfileSubmenu>
      <BackButton />

      {schoolYear && (
        <Column>
          <DashboardNavLink to={`/${schoolYear.startYear}`}>
            Skolska godina: {schoolYear.startYear}/{schoolYear.endYear}
          </DashboardNavLink>

          <DashboardNavLink to="/school-year">PROMIJENI SKOLSKU GODINU</DashboardNavLink>
        </Column>
      )}
    </ProfileSubmenu>
  );
}
