import { useFormik } from 'formik';
import { useTranslation } from 'react-i18next';
import { useNavigate, useParams } from 'react-router-dom';
import { RiseLoader } from 'react-spinners';

import { applyServerErrors } from '../../../shared/ui/form-errors.ts';
import { TextField } from '../../../shared/ui/form-fields.tsx';
import { StatusSelect } from '../../../shared/ui/form-fields.tsx';
import { FormScreen } from '../../../shared/ui/form-screen.tsx';
import { Spinner } from '../../../shared/ui/spinner.tsx';
import { colors } from '../../../shared/ui/theme.ts';
import { useSchoolYear } from '../../school-year';
import { useActivity } from '../hooks/use-activity.ts';
import { useSaveActivity } from '../hooks/use-activity-mutations.ts';
import { activitySchema } from '../model/activity-schema.ts';

export function ManageActivity() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { projectAssociateId, activityId, startYear } = useParams();
  const { data: activity } = useActivity(activityId ? Number(activityId) : undefined);
  const { data: schoolYear } = useSchoolYear(startYear ? Number(startYear) : 0);
  const { mutate: saveActivity, isLoading: isSaving } = useSaveActivity();

  const formik = useFormik({
    initialValues: {
      activityName: activity?.activityName ?? '',
      activityPrice: activity?.activityPrice ?? 0,
      projectAssociateId: Number(projectAssociateId ?? 0),
      activityStatus: activity?.activityStatus ?? 'active',
      schoolYearId: schoolYear?.id ?? 0,
    },
    validationSchema: activitySchema,
    onSubmit: (values, helpers) =>
      saveActivity(
        { id: activity?.id, activity: values },
        {
          onSuccess: () => navigate(`/${startYear}/project-associates/${projectAssociateId}`),
          onError: (error) => applyServerErrors(helpers, Object.keys(values), error),
        },
      ),
    enableReinitialize: true,
  });

  if (isSaving) {
    return <Spinner SpinnerComponent={RiseLoader} color={colors.blue500} />;
  }

  return (
    <FormScreen formik={formik}>
      <TextField name="activityName" label={t('Activity name')} />
      <TextField name="activityPrice" label={t('Activity price (EUR)')} type="number" />

      <StatusSelect name="activityStatus" />
    </FormScreen>
  );
}
