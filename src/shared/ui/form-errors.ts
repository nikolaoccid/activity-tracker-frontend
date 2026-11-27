import { FormikErrors, FormikHelpers, FormikTouched } from 'formik';

import { isApiError } from '../api';

/**
 * Field errors reported by the server. The backend validator words each problem as "<field> <what is wrong>",
 * so a message that starts with one of `fields` belongs to that field.
 */
export function serverFieldErrors(error: unknown, fields: string[]): Record<string, string> {
  if (!isApiError(error)) return {};
  const result: Record<string, string> = {};
  for (const message of error.messages) {
    const field = fields.find((name) => message.startsWith(`${name} `) || message === name);
    if (field && !(field in result)) result[field] = message;
  }
  return result;
}

/**
 * Shows the server's per-field errors next to their inputs (what the user typed stays as it is).
 * Returns false when none of the messages belongs to a field, so the caller can fall back to a general message.
 */
export function applyServerErrors<Values extends object>(
  form: Pick<FormikHelpers<Values>, 'setErrors' | 'setTouched'>,
  fields: string[],
  error: unknown,
): boolean {
  const errors = serverFieldErrors(error, fields);
  const names = Object.keys(errors);
  if (names.length === 0) return false;
  form.setTouched(Object.fromEntries(names.map((name) => [name, true])) as FormikTouched<Values>, false);
  form.setErrors(errors as FormikErrors<Values>);
  return true;
}
