import { FormikProvider, useFormik } from 'formik';
import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { PuffLoader } from 'react-spinners';

import { Card, CardBody } from '../../../shared/ui/card.tsx';
import { SecondaryButton } from '../../../shared/ui/common-styles.ts';
import { applyServerErrors } from '../../../shared/ui/form-errors.ts';
import { SelectField, TextField } from '../../../shared/ui/form-fields.tsx';
import { Spinner } from '../../../shared/ui/spinner.tsx';
import { colors } from '../../../shared/ui/theme.ts';
import { frontendFormattedDate } from '../../../shared/utils/frontend-formatted-date.ts';
import { StepForm } from '../components/wizard/step-form.tsx';
import { WizardFooter } from '../components/wizard/wizard-footer.tsx';
import { WizardShell } from '../components/wizard/wizard-shell.tsx';
import { type EnrollmentForm, useEnrollUser } from '../hooks/use-enrollment.ts';
import { useUserEnrollment } from '../hooks/use-user-enrollment.ts';
import { enrollmentSchema } from '../model/enrollment-schema.ts';
import { stepPath } from '../model/enrollment-steps.ts';

/** Step 2: enrol the child on the selected school year. `?done=1` (from the user page) returns there instead of moving on. */
export function WizardEnrollStep() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { startYear } = useParams();
  const [search] = useSearchParams();
  const { schoolYear, user, enrollment, isLoading } = useUserEnrollment();
  const { mutate: enrollUser, isLoading: isEnrolling } = useEnrollUser(user?.id ?? 0, schoolYear?.id ?? 0);
  const userUrl = `/${startYear}/users/${user?.id}`;
  const finish = useRef(false);
  const formik = useFormik({
    initialValues: {
      sourceSystem: enrollment?.sourceSystem ?? '',
      protectionType: enrollment?.protectionType ?? '',
      dateOfEnrollment: frontendFormattedDate(enrollment?.dateOfEnrollment),
    },
    enableReinitialize: true,
    validationSchema: enrollmentSchema,
    onSubmit: (form, helpers) =>
      enrollUser(
        { existing: enrollment, form: form as EnrollmentForm },
        {
          onSuccess: () =>
            navigate(
              search.get('done') === '1' || finish.current ? userUrl : stepPath(startYear, user?.id, 'activities'),
            ),
          onError: (error) => applyServerErrors(helpers, Object.keys(form), error),
        },
      ),
  });
  if (isLoading || isEnrolling) return <Spinner SpinnerComponent={PuffLoader} color={colors.blue500} />;
  const year = `${schoolYear?.startYear}/${schoolYear?.endYear}`;
  return (
    <WizardShell
      step="enroll"
      headerText={`${user?.childName ?? ''} ${user?.childSurname ?? ''}`}
      title={t('Enrol on the school year')}
      lead={t('The child must be enrolled in {{year}} before choosing activities.', { year })}
    >
      <FormikProvider value={formik}>
        <StepForm onSubmit={formik.handleSubmit}>
          <Card>
            <CardBody>
              <StepForm as="div">
                <SelectField name="sourceSystem" label={t('User source system')}>
                  <option value="">{t('Choose source system')}</option>
                  <option value="czss">{t('Social welfare')}</option>
                  <option value="obiteljskicentar">{t('Family center')}</option>
                </SelectField>
                <SelectField name="protectionType" label={t('Enrollment basis')}>
                  <option value="">{t('Choose enrollment basis')}</option>
                  <option value="zmn">{t('ZMN')}</option>
                  <option value="preporuka">{t('Recommendation')}</option>
                  <option value="udomiteljstvo">{t('Foster parents')}</option>
                </SelectField>
                <TextField name="dateOfEnrollment" label={t('Enrollment date')} type="date" />
              </StepForm>
            </CardBody>
          </Card>
          <WizardFooter
            back={{ label: t('Back'), onClick: () => navigate(userUrl) }}
            extra={
              search.get('done') === '1' ? undefined : (
                <SecondaryButton type="submit" onClick={() => (finish.current = true)}>
                  {t('Enrol and finish')}
                </SecondaryButton>
              )
            }
            next={{
              label: search.get('done') === '1' ? t('Save') : t('Next: activities'),
              beforeSubmit: () => (finish.current = false),
            }}
          />
        </StepForm>
      </FormikProvider>
    </WizardShell>
  );
}
