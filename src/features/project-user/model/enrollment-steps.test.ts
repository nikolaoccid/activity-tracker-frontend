import { describe, expect, it } from 'vitest';

import { firstOpenStep, stepIndex, stepPath } from './enrollment-steps.ts';

describe('firstOpenStep', () => {
  it('starts with the school year for a child who is not enrolled', () => {
    expect(firstOpenStep({ enrolled: false, activityCount: 0 })).toBe('enroll');
    expect(firstOpenStep({ enrolled: false, activityCount: 3 })).toBe('enroll');
  });

  it('asks for an activity once enrolled without any', () => {
    expect(firstOpenStep({ enrolled: true, activityCount: 0 })).toBe('activities');
  });

  it('has nothing open once an activity is attended; requests are optional', () => {
    expect(firstOpenStep({ enrolled: true, activityCount: 1 })).toBeNull();
  });
});

describe('stepPath', () => {
  it('keeps the public URLs of the existing routes', () => {
    expect(stepPath(2025, undefined, 'details')).toBe('/2025/users/new');
    expect(stepPath(2025, 7, 'enroll')).toBe('/2025/users/7/enroll');
    expect(stepPath(2025, 7, 'activities')).toBe('/2025/users/7/activities/new');
    expect(stepPath(2025, 7, 'requests')).toBe('/2025/users/7/requests/new');
  });

  it('orders the steps', () => {
    expect(stepIndex('details')).toBeLessThan(stepIndex('requests'));
  });
});
