import { ErrorMessage, Field, FormikProvider, useFormik } from 'formik';
import { useTranslation } from 'react-i18next';
import { useNavigate, useParams } from 'react-router-dom';

import { Button, CenterContent, Form, FormError, FormField } from '../../../shared/ui/common-styles.ts';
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
  const associateInfo = `${activity?.activity?.activityName}, ${activity?.activity?.projectAssociate?.clubName}, ${
    activity?.activity?.activityPrice !== 0 ? activity?.activity?.activityPrice + 'EUR' : t('Free')
  }`;
  const projectUserInfo = `${projectUser?.childName} ${projectUser?.childSurname}`;

  const disableUnenrollmentDate = formik.values.activityStatus !== 'inactive';

  return (
    <>
      <FormikProvider value={formik}>
        <Form onSubmit={formik.handleSubmit}>
          <FormField>
            <label>{t("Guardian's details")}</label>
            <input value={associateInfo} disabled />
          </FormField>
          <FormField>
            <label>{t("Child's details")}</label>
            <input type={'text'} value={projectUserInfo} disabled />
          </FormField>

          <FormField>
            <label htmlFor="activityStatus">{t('Status')}</label>
            <Field as="select" id="activityStatus" {...formik.getFieldProps('activityStatus')}>
              <option value="active">{t('Active')}</option>
              <option value="pending">{t('Pending')}</option>
              <option value="inactive">{t('Inactive')}</option>
            </Field>
            <ErrorMessage name="activityStatus" component="div" />
          </FormField>

          <FormField>
            <label htmlFor="actualActivityCost">{t('Actual activity price (EUR)')}</label>
            <input type="number" id="actualActivityCost" {...formik.getFieldProps('actualActivityCost')} />
            {formik.touched.actualActivityCost && formik.errors.actualActivityCost ? (
              <FormError>{formik.errors.actualActivityCost}</FormError>
            ) : null}
          </FormField>

          <FormField>
            <label htmlFor="enrollmentDate">{t('Enrollment date')}</label>
            <input type="date" id="enrollmentDate" {...formik.getFieldProps('enrollmentDate')} />
            {formik.touched.enrollmentDate && formik.errors.enrollmentDate ? (
              <FormError>{formik.errors.enrollmentDate}</FormError>
            ) : null}
          </FormField>

          <FormField>
            <label htmlFor="unenrollmentDate">{t('Activity withdrawal date')}</label>
            <input
              type="date"
              id="unenrollmentDate"
              {...formik.getFieldProps('unenrollmentDate')}
              disabled={disableUnenrollmentDate}
            />
            {formik.touched.unenrollmentDate && formik.errors.unenrollmentDate ? (
              <FormError>{formik.errors.unenrollmentDate}</FormError>
            ) : null}
          </FormField>

          <CenterContent>
            <Button type="submit">{t('Confirm')}</Button>
          </CenterContent>
        </Form>
      </FormikProvider>
    </>
  );
}
