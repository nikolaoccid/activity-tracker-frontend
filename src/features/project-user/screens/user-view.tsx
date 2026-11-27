import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { PuffLoader } from 'react-spinners';

import { ProfileContainer, ProfileHeader } from '../../../shared/ui/profile.tsx';
import { ProfileTitle } from '../../../shared/ui/profile-title.tsx';
import { SectionHeader } from '../../../shared/ui/section-header.tsx';
import { Spinner } from '../../../shared/ui/spinner.tsx';
import { colors } from '../../../shared/ui/theme.ts';
import { UserActivityTable } from '../components/user-activity-table.tsx';
import { UserDetailsTabs } from '../components/user-details-tabs.tsx';
import { useActivityEnrollments } from '../hooks/use-activity-enrollments.ts';
import { useUnenrollUser } from '../hooks/use-enrollment.ts';
import { useUserEnrollment } from '../hooks/use-user-enrollment.ts';

/** A user's profile for the selected school year: details, enrollment and the activities they attend. */
export function UserView() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { schoolYear, user, enrollment, isLoading } = useUserEnrollment();
  const { mutate: unenroll, isLoading: isUnenrolling } = useUnenrollUser();
  const { data: attendances } = useActivityEnrollments(enrollment?.id);
  const userUrl = `/${schoolYear?.startYear}/users/${user?.id}`;

  if (isLoading || isUnenrolling) return <Spinner SpinnerComponent={PuffLoader} color={colors.blue500} />;
  if (user === undefined) return null;
  return (
    <ProfileContainer>
      <ProfileTitle
        title={
          <ProfileHeader>
            {user.childName} {user.childSurname}
          </ProfileHeader>
        }
        status={enrollment?.status ?? 'inactive'}
        onEdit={() => navigate(`/${schoolYear?.startYear ?? 0}/users/${user.id}/edit`)}
      />
      <UserDetailsTabs
        user={user}
        enrollment={enrollment}
        onEnroll={() => navigate(`${userUrl}/enroll`)}
        onUnenroll={() => enrollment?.status === 'active' && unenroll(enrollment)}
      />
      <SectionHeader
        title={t('Activities')}
        addLabel={t('Add')}
        onAdd={() => navigate(`${userUrl}/activities/new`)}
        addDisabled={enrollment?.status === 'inactive'}
      />
      <UserActivityTable activities={attendances} />
    </ProfileContainer>
  );
}
