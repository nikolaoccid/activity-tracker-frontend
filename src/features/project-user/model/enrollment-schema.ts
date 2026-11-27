import i18n from 'i18next';
import * as Yup from 'yup';

/** Enrolling a user in a school year: where they came from, on what basis, and from which date. */
export const enrollmentSchema = Yup.object({
  sourceSystem: Yup.string()
    .oneOf(['czss', 'obiteljskicentar'], () => i18n.t('Source system must be selected'))
    .required(() => i18n.t('Source system must be selected')),
  protectionType: Yup.string()
    .oneOf(['zmn', 'preporuka', 'udomiteljstvo'], () => i18n.t('Enrollment basis must be selected'))
    .required(() => i18n.t('Enrollment basis must be selected')),
  dateOfEnrollment: Yup.date()
    .typeError(() => i18n.t('Enrollment date is required'))
    .required(() => i18n.t('Enrollment date is required')),
});
