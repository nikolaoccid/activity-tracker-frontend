import { useTranslation } from 'react-i18next';

import { SelectField, TextField } from '../../../shared/ui/form-fields.tsx';

/** Fields of a purchase request; render inside a Formik provider. `compact` leaves out status and category (their defaults apply). */
export function RequestFields({ compact = false }: { compact?: boolean }) {
  const { t } = useTranslation();
  return (
    <>
      <TextField name="userRequestTitle" label={t('Title')} />
      <TextField name="userRequestDescription" label={t('Description')} />
      <TextField name="userRequestQuantity" label={t('Quantity')} type="number" />
      <TextField name="userRequestCostPerUnit" label={t('Price per unit')} type="number" />
      <TextField name="userRequestStoreInfo" label={t('Store')} />
      {!compact && (
        <>
          <SelectField name="userRequestStatus" label={t('Status')}>
            <option value="approved">{t('Approved')}</option>
            <option value="pending">{t('Pending')}</option>
            <option value="rejected">{t('Rejected')}</option>
          </SelectField>
          <SelectField name="userRequestCategory" label={t('Category')}>
            <option value="sportsequipment">{t('Sports equipment')}</option>
            <option value="other">{t('Other')}</option>
          </SelectField>
        </>
      )}
    </>
  );
}
