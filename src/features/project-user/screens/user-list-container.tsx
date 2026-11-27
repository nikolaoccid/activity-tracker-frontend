import { useState } from 'react';

import { useSelectedSchoolYear } from '../../school-year';
import { DashboardContainer, useListState } from '../../shell';
import { ProjectUserFlyouts } from '../components/project-user-flyouts.tsx';
import { useUsers } from '../hooks/use-users.ts';
import { UserList } from './user-list.tsx';

export function UserListContainer() {
  const { data: schoolYear } = useSelectedSchoolYear();
  const { page, setPage, query, search } = useListState();
  const [scope, setScope] = useState<'all' | 'enrolled'>('all');
  const { data: users } = useUsers({ page, query, scope, schoolYearId: schoolYear?.id ?? 0 });

  return (
    <DashboardContainer>
      <UserList
        users={users}
        onScopeChange={setScope}
        onSearch={search}
        searchQuery={query}
        page={page}
        onPageChange={setPage}
      />
      <ProjectUserFlyouts />
    </DashboardContainer>
  );
}
