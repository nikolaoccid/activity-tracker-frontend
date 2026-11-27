import { FormikProvider, useFormik } from 'formik';
import i18n from 'i18next';
import { useTranslation } from 'react-i18next';
import { useNavigate, useParams } from 'react-router-dom';
import { RiseLoader } from 'react-spinners';
import * as Yup from 'yup';

import { Button, CenterContent, Form, PageContainer } from '../../../shared/ui/common-styles.ts';
import { SelectField, TextField } from '../../../shared/ui/form-fields.tsx';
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
            <TextField name="activityName" label={t('Activity name')} />
            <TextField name="activityPrice" label={t('Activity price (EUR)')} type="number" />

            <SelectField name="activityStatus" label={t('Status')}>
              <option value="active">{t('Active')}</option>
              <option value="pending">{t('Pending')}</option>
              <option value="inactive">{t('Inactive')}</option>
            </SelectField>

            <CenterContent>
              <Button type="submit">{t('Confirm')}</Button>
            </CenterContent>
          </Form>
        </FormikProvider>
      </CenterContent>
    </PageContainer>
  );
}
