import { ErrorMessage, Field, FormikProvider, useFormik } from 'formik';
import i18n from 'i18next';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { PuffLoader } from 'react-spinners';
import * as Yup from 'yup';

import { CenterContent, Form, FormField, PageContainer } from '../../../shared/ui/common-styles.ts';
import { Spinner } from '../../../shared/ui/spinner.tsx';
import { frontendFormattedDate } from '../../../shared/utils/frontend-formatted-date.ts';
import { type EnrollmentForm, useEnrollUser } from '../hooks/use-enrollment.ts';
import { useUserEnrollment } from '../hooks/use-user-enrollment.ts';

const validationSchema = Yup.object({
  sourceSystem: Yup.string().required(() => i18n.t('Source system must be selected')),
  protectionType: Yup.string().required(() => i18n.t('Enrollment basis must be selected')),
  dateOfEnrollment: Yup.date().required(() => i18n.t('Enrollment date is required')),
});
export const EnrollStudentOnSchoolYear = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { schoolYear, user: projectUser, enrollment: studentOnSchoolYear, isLoading } = useUserEnrollment();
  const { mutate: enrollUser, isLoading: isEnrolling } = useEnrollUser(projectUser?.id ?? 0, schoolYear?.id ?? 0);
  const formik = useFormik({
    initialValues: {
      sourceSystem: studentOnSchoolYear?.sourceSystem ?? '',
      protectionType: studentOnSchoolYear?.protectionType ?? '',
      dateOfEnrollment: frontendFormattedDate(studentOnSchoolYear?.dateOfEnrollment),
    },
    enableReinitialize: true,
    validationSchema: validationSchema,
    onSubmit: (form) =>
      enrollUser({ existing: studentOnSchoolYear, form: form as EnrollmentForm }, { onSuccess: () => navigate(-1) }),
  });

  if (isLoading || isEnrolling) {
    return <Spinner SpinnerComponent={PuffLoader} color={'#2196f3'} />;
  }

  return (
    <PageContainer>
      <CenterContent>
        <FormikProvider value={formik}>
          <Form onSubmit={formik.handleSubmit}>
            <FormField>
              <label>{t("Child's full name")}</label>
              <input type="text" value={`${projectUser?.childName} ${projectUser?.childSurname}`} disabled />
            </FormField>

            <FormField>
              <label htmlFor="sourceSystem">{t('User source system')} </label>
              <Field as="select" id="sourceSystem" {...formik.getFieldProps('sourceSystem')}>
                <option defaultChecked value="">
                  {t('Choose source system')}
                </option>
                <option value="czss">{t('Social welfare')}</option>
                <option value="obiteljskicentar">{t('Family center')}</option>
              </Field>
              <ErrorMessage name="sourceSystem" component="div" />
            </FormField>

            <FormField>
              <label htmlFor="protectionType">{t('Enrollment basis')} </label>
              <Field as="select" id="protectionType" {...formik.getFieldProps('protectionType')}>
                <option defaultChecked value="">
                  {t('Choose enrollment basis')}
                </option>
                <option value="zmn">{t('ZMN')}</option>
                <option value="preporuka">{t('Recommendation')}</option>
                <option value="udomiteljstvo">{t('Foster parents')}</option>
              </Field>
              <ErrorMessage name="protectionType" component="div" />
            </FormField>

            <FormField>
              <label htmlFor="dateOfEnrollment">{t('Enrollment date')} </label>
              <Field type="date" id="dateOfEnrollment" {...formik.getFieldProps('dateOfEnrollment')} />
              <ErrorMessage name="dateOfEnrollment" component="div" />
            </FormField>

            <CenterContent>
              <button type="submit">{t('Confirm')}</button>
            </CenterContent>
          </Form>
        </FormikProvider>
      </CenterContent>
    </PageContainer>
  );
};
