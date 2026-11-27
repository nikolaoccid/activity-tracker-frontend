import styled from '@emotion/styled';
import { useFormik } from 'formik';
import i18n from 'i18next';
import { useTranslation } from 'react-i18next';
import { useNavigate, useParams } from 'react-router-dom';
import { CircleLoader } from 'react-spinners';
import * as Yup from 'yup';

import { CenterContent, PageContainer } from '../../../shared/ui/common-styles.ts';
import { Spinner } from '../../../shared/ui/spinner.tsx';
import { useCategory } from '../hooks/use-categories.ts';
import { useSaveCategory } from '../hooks/use-category-mutations.ts';

const FormField = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: 10px;
`;
const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 45px;
  width: 100%;
`;

const FormError = styled.div`
  color: #e74c3c;
  font-weight: 500;
`;

const validationSchema = Yup.object().shape({
  categoryName: Yup.string().required(() => i18n.t('Category name is required')),
});

/** Creates a category, or edits the one in the URL. */
function ManageCategory() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { categoryId } = useParams();
  const { data: category } = useCategory(categoryId ? Number(categoryId) : undefined);
  const { mutate: saveCategory, isLoading: isSaving } = useSaveCategory();

  const formik = useFormik({
    initialValues: { categoryName: category?.categoryName ?? '' },
    validationSchema: validationSchema,
    onSubmit: (values) => saveCategory({ id: category?.id, category: values }, { onSuccess: () => navigate(-1) }),
    enableReinitialize: true,
  });

  if (isSaving) {
    return <Spinner SpinnerComponent={CircleLoader} color={'#2196f3'} />;
  }
  return (
    <PageContainer>
      <CenterContent>
        <Form onSubmit={formik.handleSubmit}>
          <FormField>
            <label htmlFor="categoryName">{t('Category name')}</label>
            <input type="text" id="categoryName" {...formik.getFieldProps('categoryName')} />
            {formik.touched.categoryName && formik.errors.categoryName ? (
              <FormError>{formik.errors.categoryName}</FormError>
            ) : null}
          </FormField>

          <CenterContent>
            <button type="submit">{t('Confirm')}</button>
          </CenterContent>
        </Form>
      </CenterContent>
    </PageContainer>
  );
}

export default ManageCategory;
