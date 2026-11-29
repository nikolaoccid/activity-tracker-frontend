import { FormikProvider, useFormik } from 'formik';
import { useTranslation } from 'react-i18next';
import { useNavigate, useParams } from 'react-router-dom';

import { applyServerErrors } from '../../../shared/ui/form-errors.ts';
import { UserFormFields } from '../components/user-form-fields.tsx';
import { StepForm } from '../components/wizard/step-form.tsx';
import { WizardFooter } from '../components/wizard/wizard-footer.tsx';
import { WizardShell } from '../components/wizard/wizard-shell.tsx';
import { useSaveUser } from '../hooks/use-save-user.ts';
import { stepPath } from '../model/enrollment-steps.ts';
import { userFormValues } from '../model/user-form-values.ts';
import { userSchema } from '../model/user-schema.ts';

/** Step 1: the child and the guardian. Saving creates the user and moves on to the school year. */
export function WizardDetailsStep() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { startYear } = useParams();
  const { mutate: saveUser, isLoading } = useSaveUser();
  const formik = useFormik({
    initialValues: userFormValues(undefined),
    validationSchema: userSchema,
    onSubmit: (values, helpers) =>
      saveUser(
        { user: values },
        {
          onSuccess: ({ id }) => navigate(stepPath(startYear, id, 'enroll')),
          onError: (error) => applyServerErrors(helpers, Object.keys(values), error),
        },
      ),
  });
  return (
    <WizardShell
      step="details"
      headerText={t('Add user')}
      title={t('Who is the child?')}
      lead={t('Enter the child and the guardian. You can change this later.')}
    >
      <FormikProvider value={formik}>
        <StepForm onSubmit={formik.handleSubmit}>
          <UserFormFields />
          <WizardFooter
            back={{ label: t('Cancel'), onClick: () => navigate(`/${startYear}/users`) }}
            next={{ label: t('Next'), disabled: isLoading }}
          />
        </StepForm>
      </FormikProvider>
    </WizardShell>
  );
}
