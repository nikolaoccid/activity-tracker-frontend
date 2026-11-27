import styled from '@emotion/styled';
import { useField } from 'formik';
import { HTMLInputTypeAttribute, ReactNode } from 'react';

import { FormError, FormField } from './common-styles.ts';
import { touchInput } from './touch.ts';

export const Input = styled.input`
  font-size: 14px;
  font-weight: normal;
  font-family: Axiforma;
  ${touchInput}
`;

const Select = styled.select`
  font-size: 14px;
  font-weight: normal;
  font-family: Axiforma;
  ${touchInput}
`;

/** Shows a field's validation error once the field was touched, tied to the control for screen readers. */
function FieldError({ id, error, touched }: { id: string; error?: string; touched: boolean }) {
  return touched && error ? (
    <FormError id={`${id}-error`} role="alert">
      {error}
    </FormError>
  ) : null;
}

interface FieldProps {
  /** Formik field name; also the element id. */
  name: string;
  label: ReactNode;
}

/** Label + input + validation message bound to a Formik field. Must be rendered inside a Formik provider. */
export function TextField({
  name,
  label,
  type = 'text',
  disabled,
}: FieldProps & { type?: HTMLInputTypeAttribute; disabled?: boolean }) {
  const [field, meta] = useField(name);
  const invalid = meta.touched && !!meta.error;
  return (
    <FormField>
      <label htmlFor={name}>{label}</label>
      <Input
        {...field}
        id={name}
        type={type}
        disabled={disabled}
        aria-invalid={invalid}
        aria-describedby={invalid ? `${name}-error` : undefined}
      />
      <FieldError id={name} error={meta.error} touched={meta.touched} />
    </FormField>
  );
}

/** Label + select bound to a Formik field; pass the <option>s as children. */
export function SelectField({ name, label, children }: FieldProps & { children: ReactNode }) {
  const [field, meta] = useField(name);
  const invalid = meta.touched && !!meta.error;
  return (
    <FormField>
      <label htmlFor={name}>{label}</label>
      <Select {...field} id={name} aria-invalid={invalid} aria-describedby={invalid ? `${name}-error` : undefined}>
        {children}
      </Select>
      <FieldError id={name} error={meta.error} touched={meta.touched} />
    </FormField>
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
