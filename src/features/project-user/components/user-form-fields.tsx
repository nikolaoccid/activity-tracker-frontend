import styled from '@emotion/styled';
import { useTranslation } from 'react-i18next';

import { CollapsibleSection } from '../../../shared/ui/collapsible-section.tsx';
import { SelectField, TextField } from '../../../shared/ui/form-fields.tsx';
import { fontSize } from '../../../shared/ui/theme.ts';

const Option = styled.option`
  font-size: ${fontSize.sm};
  font-weight: normal;
  font-family: Axiforma;
`;

/** Fields of the user form; render inside a Formik provider. */
export function UserFormFields() {
  const { t } = useTranslation();
  return (
    <>
      <CollapsibleSection title={t("Guardian's details")}>
        <TextField name="guardianName" label={t('Guardian name')} />
        <TextField name="guardianSurname" label={t('Guardian surname')} />
        <TextField name="mobilePhone" label={t('Phone number')} />
        <TextField name="email" label={t('Email')} type="email" />
      </CollapsibleSection>
      <CollapsibleSection title={t("Child's details")}>
        <TextField name="oib" label={t("Child's personal identification number (PIN)")} />
        <TextField name="childName" label={t("Child's name")} />
        <TextField name="childSurname" label={t("Child's surname")} />
        <SelectField name="gender" label={t('Gender')}>
          <Option value="male">{t('Male')}</Option>
          <Option value="female">{t('Female')}</Option>
        </SelectField>
        <TextField name="dateOfBirth" label={t('Date of birth')} type="date" />
        <TextField name="address" label={t('Address')} />
        <TextField name="city" label={t('City')} />
        <TextField name="school" label={t('School')} />
      </CollapsibleSection>
    </>
  );
}
