import { useTranslation } from 'react-i18next';
import { MdEdit } from 'react-icons/md';
import { useNavigate } from 'react-router-dom';
import { PuffLoader } from 'react-spinners';

import { AddNewButton } from '../../../shared/ui/add-new-button.tsx';
import { IconButton } from '../../../shared/ui/icon-button.tsx';
import {
  CenterContainer,
  HeaderContainer,
  HeaderWithShadow,
  ProfileContainer,
  ProfileHeader,
  RightContainer,
  Row,
} from '../../../shared/ui/profile.tsx';
import { Spinner } from '../../../shared/ui/spinner.tsx';
import { Status } from '../../../shared/ui/status.tsx';
import { PanelTitle } from '../../../shared/ui/typography.tsx';
import { UserActivityTable } from '../components/user-activity-table.tsx';
import { UserDetailsTabs } from '../components/user-details-tabs.tsx';
import { useActivityEnrollments } from '../hooks/use-activity-enrollments.ts';
import { useUnenrollUser } from '../hooks/use-enrollment.ts';
import { useUserEnrollment } from '../hooks/use-user-enrollment.ts';

const UserView = ({ onClose }: { onClose?: () => void }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { schoolYear, user: projectUser, enrollment: studentOnSchoolYear, isLoading } = useUserEnrollment();
  const { mutate: unenroll, isLoading: isUnenrolling } = useUnenrollUser();
  const { data: studentOnActivities } = useActivityEnrollments(studentOnSchoolYear?.id);

  const handleEnrollment = () => navigate(`/${schoolYear?.startYear}/users/${projectUser?.id}/enroll`);

  const handleUnenrollment = () => {
    if (studentOnSchoolYear?.status === 'active') unenroll(studentOnSchoolYear);
  };

  if (isLoading || isUnenrolling) {
    return <Spinner SpinnerComponent={PuffLoader} color={'#2196f3'} />;
  }
  return (
    projectUser !== undefined && (
      <ProfileContainer>
        <Row>
          <HeaderContainer>
            <ProfileHeader>
              {projectUser.childName} {projectUser.childSurname}
            </ProfileHeader>
            <Status status={(studentOnSchoolYear && studentOnSchoolYear.status) ?? 'inactive'}></Status>
          </HeaderContainer>
          <IconButton
            icon={MdEdit}
            label={t('Edit')}
            onClick={() => {
              navigate(`/${schoolYear ? schoolYear.startYear : 0}/users/${projectUser?.id}/edit`);
              onClose?.();
            }}
            style={{ marginRight: '25px' }}
          />
        </Row>

        <UserDetailsTabs
          user={projectUser}
          enrollment={studentOnSchoolYear}
          onEnroll={handleEnrollment}
          onUnenroll={handleUnenrollment}
        />

        <HeaderWithShadow>
          <HeaderContainer>
            <CenterContainer>
              <PanelTitle>{t('Activities')}</PanelTitle>
            </CenterContainer>

            <RightContainer>
              <AddNewButton
                text={t('Add')}
                onClick={() => navigate(`/${schoolYear?.startYear}/users/${projectUser?.id}/activities/new`)}
                disabled={studentOnSchoolYear?.status === 'inactive'}
              />
            </RightContainer>
          </HeaderContainer>
        </HeaderWithShadow>

        <UserActivityTable activities={studentOnActivities} />
      </ProfileContainer>
    )
  );
};

export default UserView;
