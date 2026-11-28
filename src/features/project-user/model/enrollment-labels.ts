import { TFunction } from 'i18next';

import { StudentOnSchoolYearResponse } from '../../../shared/api';

/** The API stores the enrollment basis as an enum value (zmn, preporuka, udomiteljstvo); this is its translated label. */
export function protectionTypeLabel(value: string, t: TFunction): string {
  const labels: Record<string, string> = {
    zmn: t('Direct enrollment'),
    preporuka: t('Recommendation'),
    udomiteljstvo: t('Foster parents'),
  };
  return labels[value] ?? value;
}

/** "Social welfare, Recommendation" for an active enrollment, otherwise "Not enrolled". */
export function enrollmentBasisLabel(enrollment: StudentOnSchoolYearResponse | null | undefined, t: TFunction): string {
  if (enrollment?.status !== 'active') return t('Not enrolled');
  const system =
    enrollment.sourceSystem.toUpperCase() === 'OBITELJSKICENTAR' ? t('Family center') : t('Social welfare');
  return `${system}, ${protectionTypeLabel(enrollment.protectionType, t)}`;
}
