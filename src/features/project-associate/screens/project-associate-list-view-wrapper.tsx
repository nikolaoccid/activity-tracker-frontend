import { DashboardContainer } from '../../shell';
import { ProjectAssociateFlyouts } from '../components/project-associate-flyouts.tsx';
import { ProjectAssociateListView } from './project-associate-list-view.tsx';

export function ProjectAssociateListViewWrapper() {
  return (
    <DashboardContainer>
      <ProjectAssociateListView />
      <ProjectAssociateFlyouts />
    </DashboardContainer>
  );
}
