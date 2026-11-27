import i18n from 'i18next';
import * as Yup from 'yup';

const wholeNumber = () =>
  Yup.number()
    .typeError(() => i18n.t('Required'))
    .integer(() => i18n.t('Enter a whole number'))
    .min(0, () => i18n.t('The value cannot be negative'))
    .required(() => i18n.t('Required'));

/** Mirrors the backend's CreateUserRequestDto: quantity and unit cost are whole, non-negative numbers. */
export const requestSchema = Yup.object({
  userRequestTitle: Yup.string()
    .trim()
    .required(() => i18n.t('Required')),
  userRequestQuantity: wholeNumber(),
  userRequestCostPerUnit: wholeNumber(),
  userRequestStoreInfo: Yup.string()
    .trim()
    .required(() => i18n.t('Required')),
  userRequestStatus: Yup.string()
    .oneOf(['approved', 'pending', 'rejected'])
    .required(() => i18n.t('Required')),
  userRequestCategory: Yup.string()
    .oneOf(['sportsequipment', 'other'])
    .required(() => i18n.t('Required')),
});
