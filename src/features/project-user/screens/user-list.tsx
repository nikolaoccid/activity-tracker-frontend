import styled from '@emotion/styled';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

import { touchInput } from '../../../shared/ui/touch.ts';
import { useSelectedSchoolYear } from '../../school-year';
import { ListScreen } from '../../shell';
import { UserListItem } from '../api/project-user.api.ts';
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
  ${touchInput}
`;

interface UserListProps {
  usersQuery: { error: unknown; refetch: () => unknown };
  users: { items: UserListItem[]; meta: { totalItems: number; totalPages: number } } | undefined;
  onScopeChange: (scope: 'all' | 'enrolled') => void;
  onSearch: (query: string) => void;
  searchQuery: string;
  page: number;
  onPageChange: (page: number) => void;
}

export function UserList({
  usersQuery,
  users,
  onScopeChange,
  onSearch,
  searchQuery,
  page,
  onPageChange,
}: UserListProps) {
  const { t } = useTranslation();
  const { data: schoolYear } = useSelectedSchoolYear();
  const navigate = useNavigate();

  return (
    <ListScreen
      headerText={t('Manage users')}
      title={t('Users list')}
      addLabel={t('Add user')}
      onAdd={() => navigate(`/${schoolYear?.startYear}/users/new`)}
      onSearch={onSearch}
      clearSearch={searchQuery === ''}
      toolbar={
        <Select
          name="users"
          id="user-select"
          aria-label={t('Users list')}
          onChange={(event) => {
            onScopeChange(event.target.value === 'enrolled' ? 'enrolled' : 'all');
            onSearch('');
          }}
        >
          <option value="all">{t('All users')}</option>
          <option value="enrolled">{t('Users enrolled on the academic year')}</option>
        </Select>
      }
      totalItems={users?.meta.totalItems}
      totalPages={users?.meta.totalPages}
      currentPage={page}
      onPageChange={onPageChange}
      query={usersQuery}
    >
      <UsersTable users={users?.items ?? []} />
    </ListScreen>
  );
}
