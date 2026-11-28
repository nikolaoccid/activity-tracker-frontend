import { describe, expect, it } from 'vitest';

import { invalidFields } from '../../../test/validation.ts';
import { enrollmentSchema } from './enrollment-schema.ts';
import { requestSchema } from './request-schema.ts';
import { userSchema } from './user-schema.ts';

const validUser = {
  oib: '12345678901',
  gender: 'male',
  guardianName: 'Ana',
  guardianSurname: 'Horvat',
  childName: 'Ivo',
  childSurname: 'Horvat',
  dateOfBirth: '2015-03-02',
  address: 'Ilica 1',
  city: 'Zagreb',
  school: '',
  mobilePhone: '091 000 0000',
  email: '',
};

describe('user schema (same rules as the backend DTO)', () => {
  it('accepts a complete user; school and email are optional', async () => {
    expect(await invalidFields(userSchema, validUser)).toEqual([]);
  });

  it('requires a PIN of exactly 11 characters', async () => {
    expect(await invalidFields(userSchema, { ...validUser, oib: '123' })).toEqual(['oib']);
    expect(await invalidFields(userSchema, { ...validUser, oib: '123456789012' })).toEqual(['oib']);
  });

  it.each(['guardianName', 'guardianSurname', 'childName', 'childSurname', 'address', 'city', 'mobilePhone'])(
    'requires %s, and rejects blanks',
    async (field) => {
      expect(await invalidFields(userSchema, { ...validUser, [field]: '   ' })).toEqual([field]);
    },
  );

  it('checks the format of an email only when one is given', async () => {
    expect(await invalidFields(userSchema, { ...validUser, email: 'nope' })).toEqual(['email']);
    expect(await invalidFields(userSchema, { ...validUser, email: 'a@b.hr' })).toEqual([]);
  });

  it('needs a date of birth and a known gender', async () => {
    expect(await invalidFields(userSchema, { ...validUser, dateOfBirth: '' })).toEqual(['dateOfBirth']);
    expect(await invalidFields(userSchema, { ...validUser, gender: 'x' })).toEqual(['gender']);
  });
});

describe('request schema', () => {
  const valid = {
    userRequestTitle: 'Boots',
    userRequestQuantity: 2,
    userRequestCostPerUnit: 30,
    userRequestStoreInfo: 'Shop',
    userRequestStatus: 'approved',
    userRequestCategory: 'other',
  };

  it('accepts whole, non-negative amounts', async () => {
    expect(await invalidFields(requestSchema, valid)).toEqual([]);
    expect(await invalidFields(requestSchema, { ...valid, userRequestQuantity: 0 })).toEqual([]);
  });

  it.each([-1, 1.5, ''])('rejects %s as quantity and as unit cost', async (bad) => {
    expect(await invalidFields(requestSchema, { ...valid, userRequestQuantity: bad })).toEqual(['userRequestQuantity']);
    expect(await invalidFields(requestSchema, { ...valid, userRequestCostPerUnit: bad })).toEqual([
      'userRequestCostPerUnit',
    ]);
  });
});

describe('enrollment schema', () => {
  it('needs a real source system and basis, not the placeholder', async () => {
    const values = { sourceSystem: '', protectionType: 'odaberi', dateOfEnrollment: '2025-09-01' };
    expect(await invalidFields(enrollmentSchema, values)).toEqual(['sourceSystem', 'protectionType']);
    expect(
      await invalidFields(enrollmentSchema, {
        sourceSystem: 'czss',
        protectionType: 'zmn',
        dateOfEnrollment: '2025-09-01',
      }),
    ).toEqual([]);
  });
});
