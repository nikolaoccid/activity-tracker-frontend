import styled from '@emotion/styled';
import { FormikProvider, useFormik } from 'formik';
import { useTranslation } from 'react-i18next';
import { useNavigate, useParams } from 'react-router-dom';
import { CircleLoader } from 'react-spinners';

import { CenterContent, PageContainer } from '../../../shared/ui/common-styles.ts';
import { applyServerErrors } from '../../../shared/ui/form-errors.ts';
import { TextField } from '../../../shared/ui/form-fields.tsx';
import { Spinner } from '../../../shared/ui/spinner.tsx';
import { useCategory } from '../hooks/use-categories.ts';
import { useSaveCategory } from '../hooks/use-category-mutations.ts';
import { categorySchema } from '../model/category-schema.ts';

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 45px;
  width: 100%;
`;

/** Creates a category, or edits the one in the URL. */
function ManageCategory() {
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
    return <Spinner SpinnerComponent={CircleLoader} color={'#2196f3'} />;
  }
  return (
    <PageContainer>
      <CenterContent>
        <FormikProvider value={formik}>
          <Form onSubmit={formik.handleSubmit}>
            <TextField name="categoryName" label={t('Category name')} />

            <CenterContent>
              <button type="submit">{t('Confirm')}</button>
            </CenterContent>
          </Form>
        </FormikProvider>
      </CenterContent>
    </PageContainer>
  );
}

export default ManageCategory;
