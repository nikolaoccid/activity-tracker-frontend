import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Form, FormikProvider, useFormik } from 'formik';
import { describe, expect, it, vi } from 'vitest';
import * as Yup from 'yup';

import { SelectField, TextField } from './form-fields.tsx';

function Harness({ onSubmit = vi.fn() }: { onSubmit?: (values: unknown) => void }) {
  const formik = useFormik({
    initialValues: { name: '', kind: 'a' },
    validationSchema: Yup.object({ name: Yup.string().required('Name is required') }),
    onSubmit,
  });
  return (
    <FormikProvider value={formik}>
      <Form>
        <TextField name="name" label="Name" />
        <SelectField name="kind" label="Kind">
          <option value="a">A</option>
          <option value="b">B</option>
        </SelectField>
        <button type="submit">Save</button>
      </Form>
    </FormikProvider>
  );
}

describe('form fields', () => {
  it('connect label and control so the field is reachable by its label', async () => {
    render(<Harness />);
    await userEvent.type(screen.getByLabelText('Name'), 'Ana');
    expect(screen.getByLabelText('Name')).toHaveValue('Ana');
  });

  it('announce a validation error and mark the control invalid once touched', async () => {
    render(<Harness />);
    expect(screen.queryByRole('alert')).toBeNull();
    await userEvent.click(screen.getByRole('button', { name: 'Save' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('Name is required');
    const input = screen.getByLabelText('Name');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAccessibleDescription('Name is required');
  });

  it('bind a select to its Formik value', async () => {
    render(<Harness />);
    await userEvent.selectOptions(screen.getByLabelText('Kind'), 'b');
    expect(screen.getByLabelText('Kind')).toHaveValue('b');
  });
});
