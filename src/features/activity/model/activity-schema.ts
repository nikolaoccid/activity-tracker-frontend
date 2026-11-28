import i18n from 'i18next';
import * as Yup from 'yup';

/** Mirrors the backend's CreateActivityDto: a name, and a whole, non-negative price (0 = free). */
export const activitySchema = Yup.object({
  activityName: Yup.string()
    .trim()
    .required(() => i18n.t('Activity name is required')),
  activityPrice: Yup.number()
    .typeError(() => i18n.t('Price is required, enter 0 if the activity is free'))
    .integer(() => i18n.t('Enter a whole number'))
    .min(0, () => i18n.t('The value cannot be negative'))
    .required(() => i18n.t('Price is required, enter 0 if the activity is free')),
});
