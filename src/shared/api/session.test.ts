import { beforeEach, describe, expect, it } from 'vitest';

import { clearSession, getToken, readSession, saveSession, SESSION_VERSION } from './session.ts';

describe('session storage', () => {
  beforeEach(() => localStorage.clear());

  it('round-trips a token under the current schema version', () => {
    saveSession('abc');
    expect(readSession()).toEqual({ version: SESSION_VERSION, token: 'abc' });
    expect(getToken()).toBe('abc');
  });

  it('is empty after clearSession', () => {
    saveSession('abc');
    clearSession();
    expect(readSession()).toBeNull();
  });

  it('adopts the pre-versioning bare token once and removes the old key', () => {
    localStorage.setItem('token', 'legacy-jwt');
    expect(getToken()).toBe('legacy-jwt');
    expect(localStorage.getItem('token')).toBeNull();
  });

  it.each([
    ['garbage', 'not json'],
    ['an older schema version', JSON.stringify({ version: 0, token: 'x' })],
    ['a missing token', JSON.stringify({ version: SESSION_VERSION })],
    ['a non-object', '42'],
  ])('discards %s instead of guessing', (_, raw) => {
    localStorage.setItem('activity-tracker.session', raw);
    expect(readSession()).toBeNull();
    expect(localStorage.getItem('activity-tracker.session')).toBeNull();
  });
});
