import { describe, expect, it, vi } from 'vitest';

import { ApiError } from '../api';
import { applyServerErrors, serverFieldErrors } from './form-errors.ts';

const validation = new ApiError(
  'validation',
  ['email must be an email', 'oib must be longer than 11 characters', 'something else'],
  400,
);

describe('serverFieldErrors', () => {
  it('assigns each message to the field it starts with', () => {
    expect(serverFieldErrors(validation, ['email', 'oib', 'city'])).toEqual({
      email: 'email must be an email',
      oib: 'oib must be longer than 11 characters',
    });
  });

  it('does not mistake a field whose name merely starts the same', () => {
    expect(serverFieldErrors(new ApiError('validation', ['childNameX is wrong'], 400), ['childName'])).toEqual({});
  });

  it('ignores errors that are not ApiErrors', () => {
    expect(serverFieldErrors(new Error('boom'), ['email'])).toEqual({});
  });
});

describe('applyServerErrors', () => {
  it('marks the fields touched and sets their errors, leaving values alone', () => {
    const form = { setErrors: vi.fn(), setTouched: vi.fn() };
    expect(applyServerErrors(form, ['email'], validation)).toBe(true);
    expect(form.setTouched).toHaveBeenCalledWith({ email: true }, false);
    expect(form.setErrors).toHaveBeenCalledWith({ email: 'email must be an email' });
  });

  it('reports false when nothing matched so the caller can show a general message', () => {
    const form = { setErrors: vi.fn(), setTouched: vi.fn() };
    expect(applyServerErrors(form, ['city'], validation)).toBe(false);
    expect(form.setErrors).not.toHaveBeenCalled();
  });
});
