import styled from '@emotion/styled';
import { useState } from 'react';
import { useAsync } from 'react-async-hook';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

import { AddNewButton } from '../../../shared/ui/add-new-button.tsx';
import { Pagination } from '../../../shared/ui/pagination.tsx';
import { useSelectedSchoolYear } from '../../school-year';
import { DashboardHeader } from '../../shell';
import { GlobalSearch } from '../../shell';
import { ContentContainer, DashboardContainer } from '../../shell';
import { Navigation } from '../../shell';
import { Divider, HeaderTitle, RowContainer, UsersHeader } from '../../shell';
import { ProjectAssociateTable } from '../components/project-associate-table.tsx';
import { useGetProjectAssociates } from '../hooks/use-get-project-associates.ts';
const Records = styled.span`
  font-family: Axiforma;
  font-size: 15px;
  font-weight: 400;
`;
export function ProjectAssociateListView() {
  const { t } = useTranslation();
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const { data: associates, refetch: refetchAssociates } = useGetProjectAssociates(currentPage, searchQuery);

  useAsync(async () => {
    await refetchAssociates();
  }, [searchQuery, currentPage]);

  const { data: schoolYear } = useSelectedSchoolYear();
  const navigate = useNavigate();

  const onSearch = (query: string) => {
    setCurrentPage(1);
    setSearchQuery(query);
  };

  return (
    <DashboardContainer>
      <Navigation />
      <ContentContainer>
        <DashboardHeader text={t('Manage associates')} />
        <UsersHeader>
          <HeaderTitle>{t('Associates list')}</HeaderTitle>
          <RowContainer>
            <GlobalSearch setSearchQuery={onSearch} />
            <AddNewButton
              text={t('Add associate')}
              onClick={() => navigate(`/${schoolYear?.startYear}/project-associates/new`)}
            />
          </RowContainer>

          <Records>
            {(associates as any)?.meta?.totalItems} {t('records found')}
          </Records>
        </UsersHeader>
        <Divider />
        <ProjectAssociateTable data={associates as any} />
        <Pagination
          totalPages={(associates as any)?.meta?.totalPages}
          currentPage={(associates as any)?.meta?.currentPage}
          setCurrentPage={setCurrentPage}
        />
      </ContentContainer>
    </DashboardContainer>
  );
}
