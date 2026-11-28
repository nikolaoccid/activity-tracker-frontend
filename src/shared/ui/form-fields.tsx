import styled from '@emotion/styled';
import { FieldInputProps, useField } from 'formik';
import { HTMLInputTypeAttribute, ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

import { FormError, FormField } from './common-styles.ts';
import { fontSize } from './theme.ts';
import { touchInput } from './touch.ts';

export const Input = styled.input`
  font-size: ${fontSize.sm};
  font-weight: normal;
  font-family: Axiforma;
  ${touchInput}
`;

const Select = styled.select`
  font-size: ${fontSize.sm};
  font-weight: normal;
  font-family: Axiforma;
  ${touchInput}
`;

interface FieldProps {
  /** Formik field name; also the element id. */
  name: string;
  label: ReactNode;
}

type ControlProps = FieldInputProps<string> & { id: string; 'aria-invalid': boolean; 'aria-describedby'?: string };

/**
 * Label, the Formik-bound control (built by `children` from the props it must receive) and the validation
 * message once the field was touched, wired together for screen readers.
 */
function FieldShell({ name, label, children }: FieldProps & { children: (control: ControlProps) => ReactNode }) {
  const [field, meta] = useField(name);
  const invalid = meta.touched && !!meta.error;
  return (
    <FormField>
      <label htmlFor={name}>{label}</label>
      {children({
        ...field,
        id: name,
        'aria-invalid': invalid,
        'aria-describedby': invalid ? `${name}-error` : undefined,
      })}
      {invalid && (
        <FormError id={`${name}-error`} role="alert">
          {meta.error}
        </FormError>
      )}
    </FormField>
  );
}

/** Label + input + validation message bound to a Formik field. Must be rendered inside a Formik provider. */
export function TextField({
  name,
  label,
  type = 'text',
  disabled,
}: FieldProps & { type?: HTMLInputTypeAttribute; disabled?: boolean }) {
  return (
    <FieldShell name={name} label={label}>
      {(control) => <Input {...control} type={type} disabled={disabled} />}
    </FieldShell>
  );
}

/** Label + select bound to a Formik field; pass the <option>s as children. */
export function SelectField({ name, label, children }: FieldProps & { children: ReactNode }) {
  return (
    <FieldShell name={name} label={label}>
      {(control) => <Select {...control}>{children}</Select>}
    </FieldShell>
  );
}

/** Active / pending / inactive, the status choice of activities, associates and attendances. */
export function StatusSelect({ name }: { name: string }) {
  const { t } = useTranslation();
  return (
    <SelectField name={name} label={t('Status')}>
      <option value="active">{t('Active')}</option>
      <option value="pending">{t('Pending')}</option>
      <option value="inactive">{t('Inactive')}</option>
    </SelectField>
  );
}

/** A labelled, non-editable value shown in the same shape as a field. */
export function ReadOnlyField({ id, label, value }: { id: string; label: ReactNode; value: string }) {
  return (
    <FormField>
      <label htmlFor={id}>{label}</label>
      <Input id={id} value={value} readOnly disabled />
    </FormField>
  );
}
