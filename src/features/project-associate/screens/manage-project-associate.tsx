import { ErrorMessage, Field, FormikProvider, useFormik } from 'formik';
import i18n from 'i18next';
import { useTranslation } from 'react-i18next';
import { useNavigate, useParams } from 'react-router-dom';
import { CircleLoader } from 'react-spinners';
import * as Yup from 'yup';

import { Button, CenterContent, Form, FormError, FormField, PageContainer } from '../../../shared/ui/common-styles.ts';
import { Spinner } from '../../../shared/ui/spinner.tsx';
import { useCategoryOptions } from '../../category';
import { useProjectAssociate } from '../hooks/use-project-associates.ts';
import { useSaveProjectAssociate } from '../hooks/use-save-project-associate.ts';

const validationSchema = Yup.object().shape({
  clubName: Yup.string().required(() => i18n.t('Club name is required')),
  email: Yup.string()
    .email(() => i18n.t('Invalid email'))
    .required(() => i18n.t('Email is required')),
  mobilePhone: Yup.string().required(() => i18n.t('Mobile phone number is required')),
  contactPerson: Yup.string().required(() => i18n.t('Contact person is required')),
  address: Yup.string().required(() => i18n.t('Address is required')),
  city: Yup.string().required(() => i18n.t('City is required')),
});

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
      id: projectAssociate?.id ?? 0,
      clubName: projectAssociate?.clubName ?? '',
      email: projectAssociate?.email ?? '',
      mobilePhone: projectAssociate?.mobilePhone ?? '',
      contactPerson: projectAssociate?.contactPerson ?? '',
      address: projectAssociate?.address ?? '',
      city: projectAssociate?.city ?? '',
      projectAssociateStatus: projectAssociate?.projectAssociateStatus ?? 'active',
      categoryId: projectAssociate?.categoryId ?? 0,
    },
    validationSchema: validationSchema,
    onSubmit: (associate) => saveAssociate({ id: projectAssociate?.id, associate }, { onSuccess: () => navigate(-1) }),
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
            <label htmlFor="clubName">{t('Club name')}</label>
            <input type="text" id="clubName" {...formik.getFieldProps('clubName')} />
            {formik.touched.clubName && formik.errors.clubName ? <FormError>{formik.errors.clubName}</FormError> : null}
          </FormField>

          <FormField>
            <label htmlFor="email">{t('Email')}</label>
            <input type="email" id="email" {...formik.getFieldProps('email')} />
            {formik.touched.email && formik.errors.email ? <FormError>{formik.errors.email}</FormError> : null}
          </FormField>
          <FormField>
            <label htmlFor="mobilePhone">{t('Phone number')}</label>
            <input type="tel" id="mobilePhone" {...formik.getFieldProps('mobilePhone')} />
            {formik.touched.mobilePhone && formik.errors.mobilePhone ? (
              <FormError>{formik.errors.mobilePhone}</FormError>
            ) : null}
          </FormField>

          <FormField>
            <label htmlFor="contactPerson">{t('Contact person')}</label>
            <input type="text" id="contactPerson" {...formik.getFieldProps('contactPerson')} />
            {formik.touched.contactPerson && formik.errors.contactPerson ? (
              <FormError>{formik.errors.contactPerson}</FormError>
            ) : null}
          </FormField>

          <FormField>
            <label htmlFor="childSurname">{t('Address')}</label>
            <input type="text" id="address" {...formik.getFieldProps('address')} />
            {formik.touched.address && formik.errors.address ? <FormError>{formik.errors.address}</FormError> : null}
          </FormField>

          <FormField>
            <label htmlFor="city">{t('City')}</label>
            <input type="text" id="city" {...formik.getFieldProps('city')} />
            {formik.touched.city && formik.errors.city ? <FormError>{formik.errors.city}</FormError> : null}
          </FormField>

          <FormikProvider value={formik}>
            <FormField>
              <label htmlFor="projectAssociateStatus">{t('Status')}</label>
              <Field as="select" id="projectAssociateStatus" {...formik.getFieldProps('projectAssociateStatus')}>
                <option value="active">{t('Active')}</option>
                <option value="pending">{t('Pending')}</option>
                <option value="inactive">{t('Inactive')}</option>
              </Field>
              <ErrorMessage name="projectAssociateStatus" component="div" />
            </FormField>

            <FormField>
              <label htmlFor="categoryId">{t('Category')}</label>
              <Field as="select" id="categoryId" {...formik.getFieldProps('categoryId')}>
                <option value="">{t('Choose the category')}</option>
                {categories?.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.categoryName}
                  </option>
                ))}
              </Field>
              <ErrorMessage name="categoryId" component="div" />
            </FormField>
          </FormikProvider>

          <CenterContent>
            <Button type="submit">{t('Confirm')}</Button>
          </CenterContent>
        </Form>
      </CenterContent>
    </PageContainer>
  );
};

export default ManageProjectAssociate;
