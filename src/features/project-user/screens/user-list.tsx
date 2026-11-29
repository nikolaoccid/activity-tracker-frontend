import styled from '@emotion/styled';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

import { SecondaryButton } from '../../../shared/ui/common-styles.ts';
import { colors } from '../../../shared/ui/theme.ts';
import { touchInput } from '../../../shared/ui/touch.ts';
import { useSelectedSchoolYear } from '../../school-year';
import { ListScreen, useListScreen } from '../../shell';
import { UsersTable } from '../components/user-table.tsx';
import { useUsers } from '../hooks/use-users.ts';

const Select = styled.select`
  font-family: Axiforma;
  font-size: 15px;
  font-weight: bold;
  max-width: 380px;
  border-radius: 8px;
  background-color: ${colors.blue100};

  appearance: none;
  background-image: url('/down-chevron.svg');
  background-repeat: no-repeat;
  background-position: right 0.7rem top 50%;
  background-size: 0.65rem auto;
  ${touchInput}
`;

/** The users list with its "all users / enrolled in this year" filter. */
export function UserList() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { data: schoolYear } = useSelectedSchoolYear();
  const [scope, setScope] = useState<'all' | 'enrolled'>('all');
  const useUsersOfScope = (page: number, query: string) =>
    useUsers({ page, query, scope, schoolYearId: schoolYear?.id ?? 0 });
  const { items, search, searchText, list } = useListScreen(useUsersOfScope);

  return (
    <ListScreen
      headerText={t('Manage users')}
      title={t('Users list')}
      addLabel={t('Add user')}
      addTo="users/new"
      list={list}
      clearSearch={searchText === ''}
      extraActions={
        <SecondaryButton type="button" onClick={() => navigate(`/${schoolYear?.startYear}/users/reenrol`)}>
          {t('Re-enrol returning children')}
        </SecondaryButton>
      }
      toolbar={
        <Select
          name="users"
          id="user-select"
          aria-label={t('Users list')}
          onChange={(event) => {
            setScope(event.target.value === 'enrolled' ? 'enrolled' : 'all');
            search('');
          }}
        >
          <option value="all">{t('All users')}</option>
          <option value="enrolled">{t('Users enrolled on the academic year')}</option>
        </Select>
      }
    >
      <UsersTable users={items} />
    </ListScreen>
  );
}
