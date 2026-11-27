import { describe, expect, it } from 'vitest';

import { ProjectUserResponse } from '../../../shared/api';
import { userFormValues } from './user-form-values.ts';

describe('userFormValues', () => {
  it('starts a new user empty, as a boy by default', () => {
    expect(userFormValues()).toMatchObject({ oib: '', gender: 'male', childName: '', email: '' });
  });

  it('fills the form from the stored user, with the birth date as yyyy-mm-dd', () => {
    const user = {
      oib: '12345678901',
      gender: 'female',
      dateOfBirth: '2015-03-02T00:00:00Z',
      school: 'S',
    } as ProjectUserResponse;
    expect(userFormValues(user)).toMatchObject({
      oib: '12345678901',
      gender: 'female',
      dateOfBirth: '2015-03-02',
      school: 'S',
    });
  });
});
