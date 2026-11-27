import styled from '@emotion/styled';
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
import { UsersTable } from '../components/user-table.tsx';

const Select = styled.select`
  font-family: Axiforma;
  font-size: 15px;
  font-weight: bold;
  max-width: 380px;
  border-radius: 8px;
  background-color: #e0e9ff;

  appearance: none;
  background-image: url('/down-chevron.svg');
  background-repeat: no-repeat;
  background-position: right 0.7rem top 50%;
  background-size: 0.65rem auto;
`;
const Records = styled.span`
  font-family: Axiforma;
  font-size: 15px;
  font-weight: 400;
`;
export function UserList({
  users,
  setUserType,
  setSearchQuery,
  searchQuery,
  setCurrentPage,
}: {
  users: {
    items: [];
    meta: { totalItems: number; itemCount: number; itemsPerPage: number; totalPages: number; currentPage: number };
  };
  setUserType: (type: string) => void;
  setSearchQuery: (query: string) => void;
  setCurrentPage: (page: number) => void;
  searchQuery: string;
}) {
  const { t } = useTranslation();
  const { data: schoolYear } = useSelectedSchoolYear();
  const navigate = useNavigate();
  const handleSelectChange = (event) => {
    setUserType(event.target.value);
    setSearchQuery('');
  };

  return (
    <DashboardContainer>
      <Navigation />
      <ContentContainer>
        <DashboardHeader text={t('Manage users')} />
        <UsersHeader>
          <HeaderTitle>{t('Users list')}</HeaderTitle>
          <RowContainer>
            <Select name="users" id="user-select" onChange={handleSelectChange}>
              <option value="all">{t('All users')}</option>
              <option value="schoolYearUsers">{t('Users enrolled on the academic year')}</option>
            </Select>
            <GlobalSearch setSearchQuery={setSearchQuery} clearSearch={searchQuery === ''} />
            <AddNewButton text={t('Add user')} onClick={() => navigate(`/${schoolYear?.startYear}/users/new`)} />
          </RowContainer>
          <Records>
            {(users as any)?.meta?.totalItems} {t('records found')}
          </Records>
        </UsersHeader>
        <Divider />
        <UsersTable users={users as any} />
        <Pagination
          totalPages={(users as any)?.meta?.totalPages}
          currentPage={(users as any)?.meta?.currentPage}
          setCurrentPage={setCurrentPage}
        />
      </ContentContainer>
    </DashboardContainer>
  );
}
