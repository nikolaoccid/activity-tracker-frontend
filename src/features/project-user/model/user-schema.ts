import i18n from 'i18next';
import * as Yup from 'yup';

const required = (key: string) =>
  Yup.string()
    .trim()
    .required(() => i18n.t(key));

/** Mirrors the backend's CreateProjectUserDto: the PIN has exactly 11 characters, school and email are optional. */
export const userSchema = Yup.object({
  oib: Yup.string()
    .required(() => i18n.t('OIB is required'))
    .length(11, () => i18n.t('OIB must have exactly 11 characters')),
  gender: Yup.string()
    .oneOf(['male', 'female'])
    .required(() => i18n.t('Gender must be selected')),
  guardianName: required('Guardian name is required'),
  guardianSurname: required('Guardian surname is required'),
  childName: required("Child's name is required"),
  childSurname: required("Child's surname is required"),
  dateOfBirth: Yup.date()
    .typeError(() => i18n.t('Date of birth is required'))
    .required(() => i18n.t('Date of birth is required')),
  address: required('Address is required'),
  city: required('City is required'),
  school: Yup.string().notRequired(),
  mobilePhone: required('Mobile phone number is required'),
  email: Yup.string()
    .trim()
    .email(() => i18n.t('Invalid email address'))
    .notRequired(),
});
