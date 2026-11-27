import i18n from 'i18next';
import * as Yup from 'yup';

const required = (key: string) =>
  Yup.string()
    .trim()
    .required(() => i18n.t(key));

/** Mirrors the backend's CreateProjectAssociateDto. */
export const associateSchema = Yup.object({
  clubName: required('Club name is required'),
  email: Yup.string()
    .trim()
    .email(() => i18n.t('Invalid email'))
    .required(() => i18n.t('Email is required')),
  mobilePhone: required('Mobile phone number is required'),
  contactPerson: required('Contact person is required'),
  address: required('Address is required'),
  city: required('City is required'),
  projectAssociateStatus: Yup.string()
    .oneOf(['active', 'inactive', 'pending'])
    .required(() => i18n.t('Required')),
  categoryId: Yup.number()
    .typeError(() => i18n.t('Choose the category'))
    .integer()
    .min(1, () => i18n.t('Choose the category'))
    .required(() => i18n.t('Choose the category')),
});
