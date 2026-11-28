import { FormikProps, FormikProvider } from 'formik';
import { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

import { Button, CenterContent, Form, PageContainer } from './common-styles.ts';

interface FormScreenProps<Values> {
  formik: FormikProps<Values>;
  /** The fields. */
  children: ReactNode;
  /** No centered page frame around the form (forms that sit inside a sheet that already pads them). */
  bare?: boolean;
  /** Form takes the full width instead of 90%. */
  wide?: boolean;
  /** Replaces the default blue "Confirm" button. */
  submit?: ReactNode;
}

/** The skeleton every edit form shares: Formik provider, form, fields and a centered submit button. */
export function FormScreen<Values>({ formik, children, bare, wide, submit }: FormScreenProps<Values>) {
  const { t } = useTranslation();
  const form = (
    <FormikProvider value={formik}>
      <Form wide={wide} onSubmit={formik.handleSubmit}>
        {children}
        <CenterContent>{submit ?? <Button type="submit">{t('Confirm')}</Button>}</CenterContent>
      </Form>
    </FormikProvider>
  );
  return bare ? (
    form
  ) : (
    <PageContainer>
      <CenterContent>{form}</CenterContent>
    </PageContainer>
  );
}
