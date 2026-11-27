import i18n from 'i18next';
import * as Yup from 'yup';

export const categorySchema = Yup.object({
  categoryName: Yup.string()
    .trim()
    .required(() => i18n.t('Category name is required')),
});
