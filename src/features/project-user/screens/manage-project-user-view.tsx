import { FormikProvider, useFormik } from 'formik';
import { useTranslation } from 'react-i18next';
import { useNavigate, useParams } from 'react-router-dom';
import { CircleLoader } from 'react-spinners';

import { Button, CenterContent, Form, PageContainer } from '../../../shared/ui/common-styles.ts';
import { applyServerErrors } from '../../../shared/ui/form-errors.ts';
import { Spinner } from '../../../shared/ui/spinner.tsx';
import { useSchoolYear, useSchoolYearFromParams } from '../../school-year';
import { UserFormFields } from '../components/user-form-fields.tsx';
import { useSaveUser } from '../hooks/use-save-user.ts';
import { useUser } from '../hooks/use-users.ts';
import { userFormValues } from '../model/user-form-values.ts';
import { userSchema } from '../model/user-schema.ts';

/** Creates a user, or edits the one in the URL. */
export function ManageProjectUserView() {
  const { t } = useTranslation();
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

  if (isSaving) return <Spinner SpinnerComponent={CircleLoader} color={'#2196f3'} />;
  return (
    <PageContainer>
      <CenterContent>
        <FormikProvider value={formik}>
          <Form onSubmit={formik.handleSubmit}>
            <UserFormFields />
            <CenterContent>
              <Button type="submit">{t('Confirm')}</Button>
            </CenterContent>
          </Form>
        </FormikProvider>
      </CenterContent>
    </PageContainer>
  );
}
