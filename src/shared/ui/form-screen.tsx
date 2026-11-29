import styled from '@emotion/styled';
import { FormikProps, FormikProvider } from 'formik';
import { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

import { Button, Form } from './common-styles.ts';
import { colors, radius, space } from './theme.ts';

/** Inside a sheet the submit button sits in a bar pinned to the bottom edge, like a native sheet's primary action. */
const SubmitBar = styled.div`
  position: sticky;
  bottom: 0;
  z-index: 1;
  margin: 0 -${space.lg} -${space.lg};
  padding: ${space.md} ${space.lg} max(${space.md}, env(safe-area-inset-bottom));
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-top: 1px solid ${colors.borderSoft};
  button {
    width: 100%;
    min-height: 48px;
    border-radius: ${radius.lg};
    font-size: 16px;
  }
`;

interface FormScreenProps<Values> {
  formik: FormikProps<Values>;
  /** The fields. */
  children: ReactNode;
  /** Replaces the default blue "Confirm" button. */
  submit?: ReactNode;
}

/** The skeleton every edit form shares (they all live in a sheet): Formik provider, form, fields and the pinned submit bar. */
export function FormScreen<Values>({ formik, children, submit }: FormScreenProps<Values>) {
  const { t } = useTranslation();
  return (
    <FormikProvider value={formik}>
      <Form onSubmit={formik.handleSubmit}>
        {children}
        <SubmitBar>{submit ?? <Button type="submit">{t('Confirm')}</Button>}</SubmitBar>
      </Form>
    </FormikProvider>
  );
}
