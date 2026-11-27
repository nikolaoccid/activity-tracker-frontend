import { describe, expect, it } from 'vitest';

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
const invalidFields = async (values: object) => {
  try {
    await associateSchema.validate(values, { abortEarly: false });
    return [];
  } catch (error) {
    return (error as { inner: { path: string }[] }).inner.map((e) => e.path);
  }
};

describe('associate schema', () => {
  it('accepts a complete associate', async () => {
    expect(await invalidFields(valid)).toEqual([]);
  });

  it('needs a valid email and a chosen category (0 or empty is "not chosen")', async () => {
    expect(await invalidFields({ ...valid, email: 'x' })).toEqual(['email']);
    expect(await invalidFields({ ...valid, categoryId: 0 })).toEqual(['categoryId']);
    expect(await invalidFields({ ...valid, categoryId: '' })).toEqual(['categoryId']);
  });
});
