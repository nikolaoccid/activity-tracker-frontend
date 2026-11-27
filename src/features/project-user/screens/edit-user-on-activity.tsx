import { useFormik } from 'formik';
import { useTranslation } from 'react-i18next';
import { useNavigate, useParams } from 'react-router-dom';

import { ReadOnlyField, TextField } from '../../../shared/ui/form-fields.tsx';
import { StatusSelect } from '../../../shared/ui/form-fields.tsx';
import { FormScreen } from '../../../shared/ui/form-screen.tsx';
import { formatPrice } from '../../../shared/utils/format-price.ts';
import { frontendFormattedDate } from '../../../shared/utils/frontend-formatted-date.ts';
import { useActivityEnrollments, useUpdateActivityEnrollment } from '../hooks/use-activity-enrollments.ts';
import { useUserEnrollment } from '../hooks/use-user-enrollment.ts';
export function EditUserOnActivity() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { activityId } = useParams();
  const { user: projectUser, enrollment: studentOnSchoolYear } = useUserEnrollment();
  const { mutate: updateEnrollment } = useUpdateActivityEnrollment();
  const { data: studentOnActivities } = useActivityEnrollments(studentOnSchoolYear?.id);

  const activity = studentOnActivities?.filter((activity) => activity.id === parseInt(activityId ?? '0'))[0];
  const formik = useFormik({
    initialValues: {
      id: activity?.activity?.id ?? 0,
      activityName: activity?.activity?.activityName ?? '',
      activityPrice: activity?.activity?.activityPrice ?? 0,
      actualActivityCost: activity?.actualActivityCost ?? 0,
      activityStatus: activity?.activityStatus ?? 'active',
      enrollmentDate: frontendFormattedDate(activity?.enrollmentDate ?? activity?.createdAt),
      unenrollmentDate: frontendFormattedDate(activity?.unenrollmentDate),
    },
    onSubmit: (values) =>
      activity &&
      updateEnrollment(
        {
          id: activity.id,
          changes: {
            id: activity.id,
            activityStatus: values.activityStatus,
            studentOnSchoolYearId: activity.studentOnSchoolYearId,
            actualActivityCost: values.actualActivityCost,
            enrollmentDate: values.enrollmentDate,
            unenrollmentDate: values.activityStatus === 'inactive' ? values.unenrollmentDate : undefined,
          },
        },
        { onSuccess: () => navigate(-1) },
      ),
    enableReinitialize: true,
  });
  const associateInfo = `${activity?.activity?.activityName}, ${activity?.activity?.projectAssociate
    ?.clubName}, ${formatPrice(activity?.activity?.activityPrice, t('Free'))}`;
  const projectUserInfo = `${projectUser?.childName} ${projectUser?.childSurname}`;

  const disableUnenrollmentDate = formik.values.activityStatus !== 'inactive';

  return (
    <FormScreen formik={formik} bare>
      <ReadOnlyField id="activityInfo" label={t('Activity')} value={associateInfo} />
      <ReadOnlyField id="userInfo" label={t('User')} value={projectUserInfo} />

      <StatusSelect name="activityStatus" />

      <TextField name="actualActivityCost" label={t('Actual activity price (EUR)')} type="number" />

      <TextField name="enrollmentDate" label={t('Enrollment date')} type="date" />

      <TextField
        name="unenrollmentDate"
        label={t('Activity withdrawal date')}
        type="date"
        disabled={disableUnenrollmentDate}
      />
    </FormScreen>
  );
}
