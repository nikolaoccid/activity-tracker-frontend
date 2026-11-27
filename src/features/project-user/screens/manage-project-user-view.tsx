import styled from '@emotion/styled';
import { FormikProvider, useFormik } from 'formik';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { IoIosArrowDown } from 'react-icons/io';
import { useNavigate, useParams } from 'react-router-dom';
import { CircleLoader } from 'react-spinners';

import { buttonReset } from '../../../shared/ui/button-reset.ts';
import { Button, CenterContent, Form, PageContainer } from '../../../shared/ui/common-styles.ts';
import { applyServerErrors } from '../../../shared/ui/form-errors.ts';
import { SelectField, TextField } from '../../../shared/ui/form-fields.tsx';
import { Spinner } from '../../../shared/ui/spinner.tsx';
import { frontendFormattedDate } from '../../../shared/utils/frontend-formatted-date.ts';
import { useSchoolYear, useSchoolYearFromParams } from '../../school-year';
import { useSaveUser } from '../hooks/use-save-user.ts';
import { useUser } from '../hooks/use-users.ts';
import { userSchema } from '../model/user-schema.ts';
const Option = styled.option`
  font-size: 14px;
  font-weight: normal;
  font-family: Axiforma;
`;
const Section = styled.div<{ show?: boolean }>`
  display: ${(props) => (props.show ? 'flex' : 'none')};
  flex-direction: column;
  gap: 15px;
`;
const SectionTitle = styled.button`
  ${buttonReset}
  min-height: 44px;
  color: #253640;
  -webkit-text-fill-color: #253640;
  text-align: left;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
`;
//This component creates and updates project user
export const ManageProjectUserView = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { userId } = useParams();
  const schoolYearFromParams = useSchoolYearFromParams();
  const { data: projectUser } = useUser(userId ? Number(userId) : undefined);
  const { data: currentSchoolYear } = useSchoolYear(schoolYearFromParams);
  const { mutate: saveUser, isLoading: isSaving } = useSaveUser();
  const [showSection, setShowSection] = useState({ child: true, guardian: true });

  const formik = useFormik({
    initialValues: {
      oib: projectUser?.oib ?? '',
      gender: projectUser?.gender ?? 'male',
      guardianName: projectUser?.guardianName ?? '',
      guardianSurname: projectUser?.guardianSurname ?? '',
      childName: projectUser?.childName ?? '',
      childSurname: projectUser?.childSurname ?? '',
      dateOfBirth: frontendFormattedDate(projectUser?.dateOfBirth) ?? '',
      address: projectUser?.address ?? '',
      city: projectUser?.city ?? '',
      school: projectUser?.school ?? '',
      mobilePhone: projectUser?.mobilePhone ?? '',
      email: projectUser?.email ?? '',
    },
    validationSchema: userSchema,
    onSubmit: (user, helpers) =>
      saveUser(
        { id: projectUser?.id, user },
        {
          onSuccess: ({ id }) => navigate(`/${currentSchoolYear?.startYear}/users/${id}`),
          onError: (error) => applyServerErrors(helpers, Object.keys(user), error),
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
            <SectionTitle
              type="button"
              aria-expanded={showSection.guardian}
              onClick={() => setShowSection({ ...showSection, guardian: !showSection.guardian })}
            >
              <h2>{t("Guardian's details")}</h2>
              <IoIosArrowDown />
            </SectionTitle>
            <Section show={showSection.guardian}>
              <TextField name="guardianName" label={t('Guardian name')} />

              <TextField name="guardianSurname" label={t('Guardian surname')} />

              <TextField name="mobilePhone" label={t('Phone number')} />

              <TextField name="email" label={t('Email')} type="email" />
            </Section>
            <SectionTitle
              type="button"
              aria-expanded={showSection.child}
              onClick={() => setShowSection({ ...showSection, child: !showSection.child })}
            >
              <h2>{t("Child's details")}</h2>
              <IoIosArrowDown />
            </SectionTitle>
            <Section show={showSection.child}>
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
            </Section>

            <CenterContent>
              <Button type="submit">{t('Confirm')}</Button>
            </CenterContent>
          </Form>
        </FormikProvider>
      </CenterContent>
    </PageContainer>
  );
};

export default ManageProjectUserView;
