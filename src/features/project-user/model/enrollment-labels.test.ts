import { describe, expect, it } from 'vitest';

import { StudentOnSchoolYearResponse } from '../../../shared/api';
import { enrollmentBasisLabel, protectionTypeLabel } from './enrollment-labels.ts';

const t = ((key: string) => key) as never;
const enrollment = (overrides: Partial<StudentOnSchoolYearResponse>) =>
  ({
    status: 'active',
    sourceSystem: 'czss',
    protectionType: 'preporuka',
    ...overrides,
  }) as StudentOnSchoolYearResponse;

describe('protectionTypeLabel', () => {
  it('translates the known values and passes unknown ones through', () => {
    expect(protectionTypeLabel('zmn', t)).toBe('Direct enrollment');
    expect(protectionTypeLabel('udomiteljstvo', t)).toBe('Foster parents');
    expect(protectionTypeLabel('other', t)).toBe('other');
  });
});

describe('enrollmentBasisLabel', () => {
  it('joins source system and basis for an active enrollment', () => {
    expect(enrollmentBasisLabel(enrollment({}), t)).toBe('Social welfare, Recommendation');
    expect(enrollmentBasisLabel(enrollment({ sourceSystem: 'obiteljskicentar' }), t)).toBe(
      'Family center, Recommendation',
    );
  });

  it.each([null, undefined, enrollment({ status: 'inactive' })])('is "Not enrolled" for %s', (value) => {
    expect(enrollmentBasisLabel(value as never, t)).toBe('Not enrolled');
  });
});
