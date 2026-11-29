import { useFormik } from 'formik';
import { useTranslation } from 'react-i18next';
import { useNavigate, useParams } from 'react-router-dom';
import { CircleLoader } from 'react-spinners';

import { applyServerErrors } from '../../../shared/ui/form-errors.ts';
import { SelectField, TextField } from '../../../shared/ui/form-fields.tsx';
import { StatusSelect } from '../../../shared/ui/form-fields.tsx';
import { FormScreen } from '../../../shared/ui/form-screen.tsx';
import { Spinner } from '../../../shared/ui/spinner.tsx';
import { colors } from '../../../shared/ui/theme.ts';
import { useCategoryOptions } from '../../category';
import { useProjectAssociate } from '../hooks/use-project-associates.ts';
import { useSaveProjectAssociate } from '../hooks/use-save-project-associate.ts';
import { associateSchema } from '../model/associate-schema.ts';

//This component creates and updates project associate
export function ManageProjectAssociate() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { startYear, projectAssociateId } = useParams();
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
          // a new club opens on its own page; an edit closes back to where it was opened
          onSuccess: (saved) => {
            if (projectAssociate) navigate(-1);
            else navigate(`/${startYear}/project-associates/${saved.id}`);
          },
          onError: (error) => applyServerErrors(helpers, Object.keys(associate), error),
        },
      ),
    enableReinitialize: true,
  });

  if (isSaving) {
    return <Spinner SpinnerComponent={CircleLoader} color={colors.blue500} />;
  }
  return (
    <FormScreen formik={formik}>
      <TextField name="clubName" label={t('Club name')} />

      <TextField name="email" label={t('Email')} type="email" />
      <TextField name="mobilePhone" label={t('Phone number')} type="tel" />

      <TextField name="contactPerson" label={t('Contact person')} />

      <TextField name="address" label={t('Address')} />

      <TextField name="city" label={t('City')} />

      <StatusSelect name="projectAssociateStatus" />

      <SelectField name="categoryId" label={t('Category')}>
        <option value="">{t('Choose the category')}</option>
        {categories?.map((category) => (
          <option key={category.id} value={category.id}>
            {category.categoryName}
          </option>
        ))}
      </SelectField>
    </FormScreen>
  );
}
