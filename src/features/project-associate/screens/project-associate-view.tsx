import { useTranslation } from 'react-i18next';
import { MdEdit } from 'react-icons/md';
import { useNavigate, useParams } from 'react-router-dom';
import { PropagateLoader } from 'react-spinners';

import { AddNewButton } from '../../../shared/ui/add-new-button.tsx';
import { IconButton } from '../../../shared/ui/icon-button.tsx';
import {
  CenterContainer,
  HeaderContainer,
  HeaderWithShadow,
  Label,
  ProfileContainer,
  ProfileHeader,
  ProfileItem,
  RightContainer,
  Row,
  Section,
  Value,
} from '../../../shared/ui/profile.tsx';
import { Spinner } from '../../../shared/ui/spinner.tsx';
import { Status } from '../../../shared/ui/status.tsx';
import { PanelTitle } from '../../../shared/ui/typography.tsx';
import { useSelectedSchoolYear } from '../../school-year';
import { ProjectAssociateActivityTable } from '../components/project-associate-activity-table.tsx';
import { useProjectAssociate } from '../hooks/use-project-associates.ts';

const ProjectAssociateView = ({ onClose }: { onClose?: () => void }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { projectAssociateId } = useParams();
  const { data: schoolYear } = useSelectedSchoolYear();
  const { data: projectAssociate, isLoading } = useProjectAssociate(
    projectAssociateId ? Number(projectAssociateId) : undefined,
  );

  if (isLoading) {
    return <Spinner SpinnerComponent={PropagateLoader} color={'#2196f3'} />;
  }

  const filteredActivities = projectAssociate?.activity?.filter(
    (activity) => activity.schoolYearId === (schoolYear ? schoolYear?.id : 0),
  );

  return (
    projectAssociate !== undefined && (
      <ProfileContainer>
        <Row>
          <HeaderContainer>
            <ProfileHeader>{projectAssociate.clubName}</ProfileHeader>
            <Status status={projectAssociate.projectAssociateStatus}></Status>
          </HeaderContainer>
          <IconButton
            icon={MdEdit}
            label={t('Edit')}
            onClick={() => {
              navigate(`/${schoolYear ? schoolYear.startYear : 0}/project-associates/${projectAssociate?.id}/edit`);
              onClose?.();
            }}
            style={{ marginRight: '25px' }}
          />
        </Row>
        <Section>
          <ProfileItem>
            <Label>{t('Category')}</Label>
            <Value>{projectAssociate?.category?.categoryName}</Value>
          </ProfileItem>
          <ProfileItem>
            <Label>{t('Email')}:</Label>
            <Value>{projectAssociate?.email}</Value>
          </ProfileItem>
          <ProfileItem>
            <Label>{t('Contact person')}</Label>
            <Value>
              {projectAssociate?.mobilePhone} - {projectAssociate?.contactPerson}
            </Value>
          </ProfileItem>
          <ProfileItem>
            <Label>{t('Address')}</Label>
            <Value>
              {projectAssociate?.address}, {projectAssociate?.city}
            </Value>
          </ProfileItem>
        </Section>

        <HeaderWithShadow>
          <HeaderContainer>
            <CenterContainer>
              <PanelTitle>{t('Activities')}</PanelTitle>
            </CenterContainer>

            <RightContainer>
              <AddNewButton
                text={t('Add')}
                onClick={() =>
                  navigate(`/${schoolYear?.startYear}/project-associates/${projectAssociate?.id}/activities/new`)
                }
                disabled={projectAssociate?.projectAssociateStatus === 'inactive'}
              />
            </RightContainer>
          </HeaderContainer>
        </HeaderWithShadow>

        <ProjectAssociateActivityTable activities={filteredActivities} />
      </ProfileContainer>
    )
  );
};

export default ProjectAssociateView;
