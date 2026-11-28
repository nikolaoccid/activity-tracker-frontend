import { DashboardContainer } from '../../shell';
import { ProjectUserFlyouts } from '../components/project-user-flyouts.tsx';
import { UserList } from './user-list.tsx';

export function UserListContainer() {
  return (
    <DashboardContainer>
      <UserList />
      <ProjectUserFlyouts />
    </DashboardContainer>
  );
}
