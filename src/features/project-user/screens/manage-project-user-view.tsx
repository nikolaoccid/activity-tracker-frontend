import { useFormik } from 'formik';
import { useNavigate, useParams } from 'react-router-dom';
import { CircleLoader } from 'react-spinners';

import { applyServerErrors } from '../../../shared/ui/form-errors.ts';
import { FormScreen } from '../../../shared/ui/form-screen.tsx';
import { Spinner } from '../../../shared/ui/spinner.tsx';
import { colors } from '../../../shared/ui/theme.ts';
import { useSchoolYear, useSchoolYearFromParams } from '../../school-year';
import { UserFormFields } from '../components/user-form-fields.tsx';
import { useSaveUser } from '../hooks/use-save-user.ts';
import { useUser } from '../hooks/use-users.ts';
import { userFormValues } from '../model/user-form-values.ts';
import { userSchema } from '../model/user-schema.ts';

/** Creates a user, or edits the one in the URL. */
export function ManageProjectUserView() {
  const navigate = useNavigate();
  const { userId } = useParams();
  const { data: user } = useUser(userId ? Number(userId) : undefined);
  const { data: schoolYear } = useSchoolYear(useSchoolYearFromParams());
  const { mutate: saveUser, isLoading: isSaving } = useSaveUser();

  const formik = useFormik({
    initialValues: userFormValues(user),
    validationSchema: userSchema,
    onSubmit: (values, helpers) =>
      saveUser(
        { id: user?.id, user: values },
        {
          onSuccess: ({ id }) => navigate(`/${schoolYear?.startYear}/users/${id}`),
          onError: (error) => applyServerErrors(helpers, Object.keys(values), error),
        },
      ),
    enableReinitialize: true,
  });

  if (isSaving) return <Spinner SpinnerComponent={CircleLoader} color={colors.blue500} />;
  return (
    <FormScreen formik={formik}>
      <UserFormFields />
    </FormScreen>
  );
}
