import { useNavigate } from 'react-router-dom';
import { PuffLoader } from 'react-spinners';

import { Spinner } from '../../../shared/ui/spinner.tsx';
import { colors } from '../../../shared/ui/theme.ts';
import { PageFrame } from '../components/page-frame.tsx';
import { ActivitiesCard } from '../components/user-page/activities-card.tsx';
import { DetailsCard } from '../components/user-page/details-card.tsx';
import { EnrollmentCard } from '../components/user-page/enrollment-card.tsx';
import { UserSummary } from '../components/user-page/user-summary.tsx';
import { UserPageFlyouts } from '../components/user-page-flyouts.tsx';
import { useActivityEnrollments, useRemoveActivityEnrollment } from '../hooks/use-activity-enrollments.ts';
import { useUnenrollUser } from '../hooks/use-enrollment.ts';
import { useUserEnrollment } from '../hooks/use-user-enrollment.ts';
import { splitRequests, useDeleteUserRequest, useUserRequests } from '../hooks/use-user-requests.ts';
import { firstOpenStep, stepPath } from '../model/enrollment-steps.ts';

/** One page per child for the selected school year: enrolment, activities with their requests, and the details. */
export function UserPage() {
  const navigate = useNavigate();
  const { schoolYear, user, enrollment, isLoading } = useUserEnrollment();
  const { data: attendances } = useActivityEnrollments(enrollment?.id);
  const { data: requests } = useUserRequests(enrollment?.id);
  const { mutate: unenroll, isLoading: isUnenrolling } = useUnenrollUser();
  const { mutate: removeAttendance } = useRemoveActivityEnrollment();
  const { mutate: deleteRequest } = useDeleteUserRequest();
  if (isLoading || isUnenrolling) return <Spinner SpinnerComponent={PuffLoader} color={colors.blue500} />;
  if (user === undefined) return null;

  const startYear = schoolYear?.startYear;
  const userUrl = `/${startYear}/users/${user.id}`;
  const enrolled = enrollment?.status === 'active';
  const nextStep = firstOpenStep({ enrolled, activityCount: attendances?.length ?? 0 });
  const year = `${schoolYear?.startYear}/${schoolYear?.endYear}`;
  const go = (step: Parameters<typeof stepPath>[2]) => navigate(stepPath(startYear, user.id, step));
  return (
    <PageFrame headerText={`${user.childName} ${user.childSurname}`}>
      <UserSummary
        user={user}
        enrollment={enrollment}
        nextStep={nextStep}
        usersUrl={`/${startYear}/users`}
        onEdit={() => go('details')}
        onContinue={() => go(nextStep ?? 'activities')}
      />
      <EnrollmentCard
        year={year}
        enrollment={enrollment}
        onEnroll={() => go('enroll')}
        onEdit={() => navigate(`${stepPath(startYear, user.id, 'enroll')}?done=1`)}
        onWithdraw={() => enrollment && unenroll(enrollment)}
      />
      <ActivitiesCard
        attendances={attendances}
        requests={splitRequests(requests).activityRequests}
        canAdd={enrolled}
        onAdd={() => go('activities')}
        onEdit={(id) => navigate(`${userUrl}/activities/${id}/edit`)}
        onRemove={(id) => removeAttendance(id)}
        onAddRequest={(id) => navigate(`${userUrl}/activities/${id}/request/new`)}
        onEditRequest={(id, requestId) => navigate(`${userUrl}/activities/${id}/request/${requestId}/edit`)}
        onDeleteRequest={(id) => deleteRequest(id)}
      />
      <DetailsCard user={user} />
      <UserPageFlyouts />
    </PageFrame>
  );
}
