import { useNavigate, useParams } from 'react-router-dom';
import { RiseLoader } from 'react-spinners';

import { FormScreen } from '../../../shared/ui/form-screen.tsx';
import { Spinner } from '../../../shared/ui/spinner.tsx';
import { colors } from '../../../shared/ui/theme.ts';
import { RequestFields } from '../components/request-fields.tsx';
import { useRequestForm } from '../hooks/use-request-form.ts';

/** Sheet to add or edit one purchase request of an activity the child attends. */
export function AddEditRequestView() {
  const navigate = useNavigate();
  const { startYear, userId, activityId, requestId } = useParams();
  const { formik, isSaving } = useRequestForm({
    activityId: Number(activityId ?? 0),
    requestId: requestId ? Number(requestId) : undefined,
    onDone: () => navigate(`/${startYear}/users/${userId}`),
  });
  if (isSaving) return <Spinner SpinnerComponent={RiseLoader} color={colors.blue500} />;
  return (
    <FormScreen formik={formik}>
      <RequestFields />
    </FormScreen>
  );
}
