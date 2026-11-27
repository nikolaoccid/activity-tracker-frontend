import styled from '@emotion/styled';
import { useState } from 'react';
import { useAsync } from 'react-async-hook';
import { useTranslation } from 'react-i18next';
import { BiSolidCategoryAlt } from 'react-icons/bi';
import { useNavigate } from 'react-router-dom';

import { AddNewButton } from '../../../shared/ui/add-new-button.tsx';
import { Pagination } from '../../../shared/ui/pagination.tsx';
import { useSelectedSchoolYear } from '../../school-year';
import { useSchoolYears } from '../../school-year';
import { DashboardHeader } from '../../shell';
import { GlobalSearch } from '../../shell';
import { ContentContainer, DashboardContainer } from '../../shell';
import { Navigation } from '../../shell';
import { Divider, HeaderTitle, UsersHeader } from '../../shell';
import { SchoolYearsTable } from '../components/school-years-table.tsx';

export const RowContainer = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;

  @media (max-width: 1100px) {
    flex-direction: column;
    gap: 20px;
  }
`;
const Records = styled.span`
  font-family: Axiforma;
  font-size: 15px;
  font-weight: 400;
`;
export function SchoolYearsPage() {
  const { t } = useTranslation();
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const { data: schoolYear } = useSelectedSchoolYear();
  const navigate = useNavigate();
  const { data: schoolYears, refetch } = useSchoolYears(currentPage, searchQuery);

  useAsync(async () => {
    await refetch();
  }, [searchQuery, currentPage]);

  const onSearch = (query: string) => {
    setCurrentPage(1);
    setSearchQuery(query);
  };

  return (
    <DashboardContainer>
      <Navigation />
      <ContentContainer>
        <DashboardHeader text={t('Manage academic years')} />
        <UsersHeader>
          <HeaderTitle>{t('Academic years list')}</HeaderTitle>
          <RowContainer>
            <GlobalSearch setSearchQuery={onSearch} />
            <AddNewButton
              text={t('Add new academic year')}
              onClick={() => navigate(`/${schoolYear?.startYear}/school-years/new`)}
              Icon={BiSolidCategoryAlt}
            />
          </RowContainer>

          <Records>
            {(schoolYears as any)?.meta?.totalItems} {t('records found')}
          </Records>
        </UsersHeader>
        <Divider />
        <SchoolYearsTable data={schoolYears as any} />
        <Pagination
          totalPages={(schoolYears as any)?.meta?.totalPages}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />
      </ContentContainer>
    </DashboardContainer>
  );
}
