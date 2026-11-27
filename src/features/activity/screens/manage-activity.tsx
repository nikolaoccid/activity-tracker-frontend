import { ErrorMessage, Field, FormikProvider, useFormik } from 'formik';
import i18n from 'i18next';
import { useTranslation } from 'react-i18next';
import { useNavigate, useParams } from 'react-router-dom';
import { RiseLoader } from 'react-spinners';
import * as Yup from 'yup';

import { Button, CenterContent, Form, FormError, FormField, PageContainer } from '../../../shared/ui/common-styles.ts';
import { Spinner } from '../../../shared/ui/spinner.tsx';
import { useSchoolYear } from '../../school-year';
import { useActivity } from '../hooks/use-activity.ts';
import { useSaveActivity } from '../hooks/use-activity-mutations.ts';

const validationSchema = Yup.object({
  activityName: Yup.string().required(() => i18n.t('Activity name is required')),
  activityPrice: Yup.number().required(() => i18n.t('Price is required, enter 0 if the activity is free')),
});

export function ManageActivity() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { projectAssociateId, activityId, startYear } = useParams();
  const { data: activity } = useActivity(activityId ? Number(activityId) : undefined);
  const { data: schoolYear } = useSchoolYear(startYear ? Number(startYear) : 0);
  const { mutate: saveActivity, isLoading: isSaving } = useSaveActivity();

  const formik = useFormik({
    initialValues: {
      id: activity?.id ?? 0,
      activityName: activity?.activityName ?? '',
      activityPrice: activity?.activityPrice ?? 0,
      projectAssociateId: Number(projectAssociateId ?? 0),
      activityStatus: activity?.activityStatus ?? 'active',
      schoolYearId: schoolYear?.id ?? 0,
    },
    validationSchema: validationSchema,
    onSubmit: (activityFormData) =>
      saveActivity(
        { id: activity?.id, activity: activityFormData },
        { onSuccess: () => navigate(`/${startYear}/project-associates/${projectAssociateId}`) },
      ),
    enableReinitialize: true,
  });

  if (isSaving) {
    return <Spinner SpinnerComponent={RiseLoader} color={'#2196f3'} />;
  }

  return (
    <PageContainer>
      <CenterContent>
        <FormikProvider value={formik}>
          <Form onSubmit={formik.handleSubmit}>
            <FormField>
              <label htmlFor="activityName">{t('Activity name')}</label>
              <input type="text" id="activityName" {...formik.getFieldProps('activityName')} />
              {formik.touched.activityName && formik.errors.activityName ? (
                <FormError>{formik.errors.activityName}</FormError>
              ) : null}
            </FormField>
            <FormField>
              <label htmlFor="activityPrice">{t('Activity price (EUR)')}</label>
              <input type="number" id="activityPrice" {...formik.getFieldProps('activityPrice')} />
              {formik.touched.activityPrice && formik.errors.activityPrice ? (
                <FormError>{formik.errors.activityPrice}</FormError>
              ) : null}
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

            <CenterContent>
              <Button type="submit">{t('Confirm')}</Button>
            </CenterContent>
          </Form>
        </FormikProvider>
      </CenterContent>
    </PageContainer>
  );
}
