import styled from '@emotion/styled';
import { useTranslation } from 'react-i18next';
import { MdEdit } from 'react-icons/md';
import { useNavigate, useParams } from 'react-router-dom';
import { PropagateLoader } from 'react-spinners';

import { AddNewButton } from '../../../shared/ui/add-new-button.tsx';
import { IconButton } from '../../../shared/ui/icon-button.tsx';
import { Spinner } from '../../../shared/ui/spinner.tsx';
import { Status } from '../../../shared/ui/status.tsx';
import { PanelTitle } from '../../../shared/ui/typography.tsx';
import { useSelectedSchoolYear } from '../../school-year';
import { ProjectAssociateActivityTable } from '../components/project-associate-activity-table.tsx';
import { useProjectAssociate } from '../hooks/use-project-associates.ts';

const ProfileContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  font-family: Axiforma;
`;

const ProfileHeader = styled.h2`
  //margin-bottom: 10px;
`;
const Row = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
`;

const HeaderContainer = styled.div`
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
`;

const ProfileItem = styled.div`
  display: flex;
  align-items: center;
  margin: 5px 0;
`;

const Label = styled.span`
  font-weight: bold;
  margin-right: 10px;
  font-size: 14px;
`;

const Value = styled.span`
  font-weight: normal;
  font-size: 14px;
`;

export const TdWithGap = styled.td`
  display: flex;
  justify-content: center;
  gap: 20px;
`;
const Section = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  width: 100%;
  padding: 20px;
  height: 30vh;
`;
const HeaderWithShadow = styled.div`
  display: flex;
  flex: 1;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 50px;
  background-color: white;
  box-shadow: 0px 2px 5px -1px rgba(0, 0, 0, 0.2);
`;
const CenterContainer = styled.div`
  display: flex;
  flex: 1;
  justify-content: center;
  align-items: center;
`;
const RightContainer = styled.div`
  margin-left: auto;
  padding: 10px;
`;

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
