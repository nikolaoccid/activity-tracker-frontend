import { describe, expect, it } from 'vitest';

import { stepIndex, stepPath } from './enrollment-steps.ts';

describe('stepPath', () => {
  it('keeps the public URLs of the existing routes', () => {
    expect(stepPath(2025, undefined, 'details')).toBe('/2025/users/new');
    expect(stepPath(2025, 7, 'enroll')).toBe('/2025/users/7/enroll');
    expect(stepPath(2025, 7, 'activities')).toBe('/2025/users/7/activities/new');
    expect(stepPath(2025, 7, 'requests')).toBe('/2025/users/7/requests/new');
  });

  it('sends an existing user to the edit sheet for the details step', () => {
    expect(stepPath(2025, 7, 'details')).toBe('/2025/users/7/edit');
  });

  it('orders the steps', () => {
    expect(stepIndex('details')).toBeLessThan(stepIndex('requests'));
  });
});
