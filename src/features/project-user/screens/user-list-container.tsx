import { useState } from 'react';
import { useAsync } from 'react-async-hook';
import { useParams } from 'react-router-dom';

import { useSchoolYear } from '../../school-year';
import { DashboardContainer } from '../../shell';
import { ProjectUserFlyouts } from '../components/project-user-flyouts.tsx';
import { useGetProjectUserByPageAndQuery, useGetProjectUsersBySchoolYear } from '../hooks/use-get-project-users.ts';
import { UserList } from './user-list.tsx';


export function UserListContainer() {
  const { startYear } = useParams();
  const { data: schoolYear } = useSchoolYear(startYear ? parseInt(startYear ?? '0') : 0);

  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [userType, setUserType] = useState('all');

  const { data: apiUsers, refetch: refetchByPageAndQuery } = useGetProjectUserByPageAndQuery(
    currentPage,
    searchQuery,
    schoolYear?.id,
  );
  const { data: apiUsersAll, refetch } = useGetProjectUsersBySchoolYear(
    schoolYear?.id.toString() ?? '0',
    currentPage,
    searchQuery,
    'active',
    'dateOfEnrollment',
  );

  useAsync(async () => {
    if (userType === 'all') {
      await refetchByPageAndQuery();
    } else {
      await refetch();
    }
  }, [userType, searchQuery, currentPage, schoolYear]);

  const onSearch = (query: string) => {
    setCurrentPage(1);
    setSearchQuery(query);
  };

  return (
    <DashboardContainer>
      <UserList
        users={userType === 'all' ? apiUsers : (apiUsersAll as any)}
        setUserType={setUserType}
        setSearchQuery={onSearch}
        searchQuery={searchQuery}
        setCurrentPage={setCurrentPage}
      />

      <ProjectUserFlyouts />
    </DashboardContainer>
  );
}
