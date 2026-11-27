import { describe, expect, it } from 'vitest';

import { invalidFields } from '../../../test/validation.ts';
import { associateSchema } from './associate-schema.ts';

const valid = {
  clubName: 'Club',
  email: 'club@example.com',
  mobilePhone: '091',
  contactPerson: 'Ana',
  address: 'Ilica 1',
  city: 'Zagreb',
  projectAssociateStatus: 'active',
  categoryId: 3,
};
describe('associate schema', () => {
  it('accepts a complete associate', async () => {
    expect(await invalidFields(associateSchema, valid)).toEqual([]);
  });

  it('needs a valid email and a chosen category (0 or empty is "not chosen")', async () => {
    expect(await invalidFields(associateSchema, { ...valid, email: 'x' })).toEqual(['email']);
    expect(await invalidFields(associateSchema, { ...valid, categoryId: 0 })).toEqual(['categoryId']);
    expect(await invalidFields(associateSchema, { ...valid, categoryId: '' })).toEqual(['categoryId']);
  });
});
