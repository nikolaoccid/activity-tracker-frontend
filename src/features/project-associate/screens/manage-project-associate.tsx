import { FormikProvider, useFormik } from 'formik';
import { useTranslation } from 'react-i18next';
import { useNavigate, useParams } from 'react-router-dom';
import { CircleLoader } from 'react-spinners';

import { Button, CenterContent, Form, PageContainer } from '../../../shared/ui/common-styles.ts';
import { applyServerErrors } from '../../../shared/ui/form-errors.ts';
import { SelectField, TextField } from '../../../shared/ui/form-fields.tsx';
import { Spinner } from '../../../shared/ui/spinner.tsx';
import { useCategoryOptions } from '../../category';
import { useProjectAssociate } from '../hooks/use-project-associates.ts';
import { useSaveProjectAssociate } from '../hooks/use-save-project-associate.ts';
import { associateSchema } from '../model/associate-schema.ts';

//This component creates and updates project associate
export const ManageProjectAssociate = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { projectAssociateId } = useParams();
  const { data: projectAssociate } = useProjectAssociate(projectAssociateId ? Number(projectAssociateId) : undefined);
  const { mutate: saveAssociate, isLoading: isSaving } = useSaveProjectAssociate();
  const { data: categories } = useCategoryOptions();

  const formik = useFormik({
    initialValues: {
      clubName: projectAssociate?.clubName ?? '',
      email: projectAssociate?.email ?? '',
      mobilePhone: projectAssociate?.mobilePhone ?? '',
      contactPerson: projectAssociate?.contactPerson ?? '',
      address: projectAssociate?.address ?? '',
      city: projectAssociate?.city ?? '',
      projectAssociateStatus: projectAssociate?.projectAssociateStatus ?? 'active',
      categoryId: projectAssociate?.categoryId ?? 0,
    },
    validationSchema: associateSchema,
    onSubmit: (associate, helpers) =>
      saveAssociate(
        { id: projectAssociate?.id, associate },
        {
          onSuccess: () => navigate(-1),
          onError: (error) => applyServerErrors(helpers, Object.keys(associate), error),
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
            <TextField name="clubName" label={t('Club name')} />

            <TextField name="email" label={t('Email')} type="email" />
            <TextField name="mobilePhone" label={t('Phone number')} type="tel" />

            <TextField name="contactPerson" label={t('Contact person')} />

            <TextField name="address" label={t('Address')} />

            <TextField name="city" label={t('City')} />

            <SelectField name="projectAssociateStatus" label={t('Status')}>
              <option value="active">{t('Active')}</option>
              <option value="pending">{t('Pending')}</option>
              <option value="inactive">{t('Inactive')}</option>
            </SelectField>

            <SelectField name="categoryId" label={t('Category')}>
              <option value="">{t('Choose the category')}</option>
              {categories?.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.categoryName}
                </option>
              ))}
            </SelectField>

            <CenterContent>
              <Button type="submit">{t('Confirm')}</Button>
            </CenterContent>
          </Form>
        </FormikProvider>
      </CenterContent>
    </PageContainer>
  );
};

export default ManageProjectAssociate;
