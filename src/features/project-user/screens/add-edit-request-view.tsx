import styled from '@emotion/styled';
import { ErrorMessage, Field, FormikProvider, useFormik } from 'formik';
import i18n from 'i18next';
import { useTranslation } from 'react-i18next';
import { useNavigate, useParams } from 'react-router-dom';
import { RiseLoader } from 'react-spinners';
import * as Yup from 'yup';

import type {
  CreateUserRequestDtoUserRequestCategoryEnum,
  CreateUserRequestDtoUserRequestStatusEnum,
} from '../../../shared/api';
import { Button, CenterContent, FormError, FormField } from '../../../shared/ui/common-styles.ts';
import { Spinner } from '../../../shared/ui/spinner.tsx';
import { useUserEnrollment } from '../hooks/use-user-enrollment.ts';
import { useCreateUserRequest, useUpdateUserRequest, useUserRequests } from '../hooks/use-user-requests.ts';
const validationSchema = Yup.object({
  userRequestTitle: Yup.string().required(() => i18n.t('Required')),
  userRequestQuantity: Yup.number().required(() => i18n.t('Required')),
  userRequestCostPerUnit: Yup.number().required(() => i18n.t('Required')),
  userRequestStoreInfo: Yup.string().required(() => i18n.t('Required')),
  userRequestStatus: Yup.string().required(() => i18n.t('Required')),
  userRequestCategory: Yup.string().required(() => i18n.t('Required')),
});
export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 45px;
  width: 90%;
`;
export function AddEditRequestView() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { startYear, userId, activityId, requestId } = useParams();
  const { enrollment: studentOnSchoolYear } = useUserEnrollment();
  const { data: userRequests } = useUserRequests(studentOnSchoolYear?.id);
  const userRequest = userRequests?.find((request) => request.id === Number(requestId));
  const { mutate: createRequest, isLoading: isCreating } = useCreateUserRequest();
  const { mutate: updateRequest, isLoading: isUpdating } = useUpdateUserRequest();
  const backToActivity = () => navigate(`/${startYear}/users/${userId}/activities/${activityId}`);

  const formik = useFormik({
    initialValues: {
      userRequestStatus: (requestId && userRequest?.userRequestStatus) ?? 'approved',
      userRequestCategory: (requestId && userRequest?.userRequestCategory) ?? 'sportsequipment',
      userRequestTitle: (requestId && userRequest?.userRequestTitle) ?? '',
      userRequestDescription: (requestId && userRequest?.userRequestDescription) ?? '',
      userRequestQuantity: (requestId && userRequest?.userRequestQuantity) ?? 1,
      userRequestCostPerUnit: (requestId && userRequest?.userRequestCostPerUnit) ?? 0,
      userRequestStoreInfo: (requestId && userRequest?.userRequestStoreInfo) ?? '',
    },
    validationSchema: validationSchema,
    onSubmit: (values) => {
      const changes = {
        studentOnActivityId: Number(activityId ?? 0),
        studentOnSchoolYearId: studentOnSchoolYear?.id,
        userRequestStatus: values.userRequestStatus as CreateUserRequestDtoUserRequestStatusEnum,
        userRequestCategory: values.userRequestCategory as CreateUserRequestDtoUserRequestCategoryEnum,
        userRequestTitle: values.userRequestTitle,
        userRequestDescription: values.userRequestDescription,
        userRequestQuantity: values.userRequestQuantity ? values.userRequestQuantity : undefined,
        userRequestCostPerUnit: values.userRequestCostPerUnit as number,
        userRequestStoreInfo: values.userRequestStoreInfo,
      };
      if (requestId) {
        updateRequest(
          { id: Number(requestId), changes: { ...changes, id: Number(requestId) } },
          { onSuccess: backToActivity },
        );
      } else {
        createRequest(changes, { onSuccess: backToActivity });
      }
    },
    enableReinitialize: true,
  });

  if (isCreating || isUpdating) {
    return <Spinner SpinnerComponent={RiseLoader} color={'#2196f3'} />;
  }
  return (
    <FormikProvider value={formik}>
      <Form onSubmit={formik.handleSubmit}>
        <FormField>
          <label htmlFor="userRequestTitle">{t('Title')}</label>
          <input type="text" id="userRequestTitle" {...formik.getFieldProps('userRequestTitle')} />
          {formik.touched.userRequestTitle && formik.errors.userRequestTitle ? (
            <FormError>{formik.errors.userRequestTitle}</FormError>
          ) : null}
        </FormField>

        <FormField>
          <label htmlFor="userRequestDescription">{t('Description')}</label>
          <input type="text" id="userRequestDescription" {...formik.getFieldProps('userRequestDescription')} />
          {formik.touched.userRequestDescription && formik.errors.userRequestDescription ? (
            <FormError>{formik.errors.userRequestDescription}</FormError>
          ) : null}
        </FormField>

        <FormField>
          <label htmlFor="userRequestQuantity">{t('Quantity')}</label>
          <input type="number" id="userRequestQuantity" {...formik.getFieldProps('userRequestQuantity')} />
          {formik.touched.userRequestQuantity && formik.errors.userRequestQuantity ? (
            <FormError>{formik.errors.userRequestQuantity}</FormError>
          ) : null}
        </FormField>

        <FormField>
          <label htmlFor="userRequestCostPerUnit">{t('Price per unit')}</label>
          <input type="number" id="userRequestCostPerUnit" {...formik.getFieldProps('userRequestCostPerUnit')} />
          {formik.touched.userRequestCostPerUnit && formik.errors.userRequestCostPerUnit ? (
            <FormError>{formik.errors.userRequestCostPerUnit}</FormError>
          ) : null}
        </FormField>

        <FormField>
          <label htmlFor="userRequestStoreInfo">{t('Store')}</label>
          <input type="text" id="userRequestStoreInfo" {...formik.getFieldProps('userRequestStoreInfo')} />
          {formik.touched.userRequestStoreInfo && formik.errors.userRequestStoreInfo ? (
            <FormError>{formik.errors.userRequestStoreInfo}</FormError>
          ) : null}
        </FormField>

        <FormField>
          <label htmlFor="userRequestStatus">{t('Status')}</label>
          <Field as="select" id="userRequestStatus" {...formik.getFieldProps('userRequestStatus')}>
            <option value="approved">{t('Approved')}</option>
            <option value="pending">{t('Pending')}</option>
            <option value="rejected">{t('Rejected')}</option>
          </Field>
          <ErrorMessage name="userRequestStatus" component="div" />
        </FormField>

        <FormField>
          <label htmlFor="userRequestCategory">{t('Category')}</label>
          <Field as="select" id="userRequestCategory" {...formik.getFieldProps('userRequestCategory')}>
            <option value="sportsequipment">{t('Sports equipment')}</option>
            <option value="other">{t('Other')}</option>
          </Field>
          <ErrorMessage name="userRequestCategory" component="div" />
        </FormField>

        <CenterContent>
          <Button type="submit">{t('Confirm')}</Button>
        </CenterContent>
      </Form>
    </FormikProvider>
  );
}
