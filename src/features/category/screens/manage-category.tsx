import { useFormik } from 'formik';
import { useTranslation } from 'react-i18next';
import { useNavigate, useParams } from 'react-router-dom';
import { CircleLoader } from 'react-spinners';

import { applyServerErrors } from '../../../shared/ui/form-errors.ts';
import { TextField } from '../../../shared/ui/form-fields.tsx';
import { FormScreen } from '../../../shared/ui/form-screen.tsx';
import { Spinner } from '../../../shared/ui/spinner.tsx';
import { colors } from '../../../shared/ui/theme.ts';
import { useCategory } from '../hooks/use-categories.ts';
import { useSaveCategory } from '../hooks/use-category-mutations.ts';
import { categorySchema } from '../model/category-schema.ts';

/** Creates a category, or edits the one in the URL. */
export function ManageCategory() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { categoryId } = useParams();
  const { data: category } = useCategory(categoryId ? Number(categoryId) : undefined);
  const { mutate: saveCategory, isLoading: isSaving } = useSaveCategory();

  const formik = useFormik({
    initialValues: { categoryName: category?.categoryName ?? '' },
    validationSchema: categorySchema,
    onSubmit: (values, helpers) =>
      saveCategory(
        { id: category?.id, category: values },
        {
          onSuccess: () => navigate(-1),
          onError: (error) => applyServerErrors(helpers, Object.keys(values), error),
        },
      ),
    enableReinitialize: true,
  });

  if (isSaving) {
    return <Spinner SpinnerComponent={CircleLoader} color={colors.blue500} />;
  }
  return (
    <FormScreen formik={formik} wide submit={<button type="submit">{t('Confirm')}</button>}>
      <TextField name="categoryName" label={t('Category name')} />
    </FormScreen>
  );
}
