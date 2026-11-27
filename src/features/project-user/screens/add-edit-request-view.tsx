import styled from '@emotion/styled';
import { FormikProvider, useFormik } from 'formik';
import { useTranslation } from 'react-i18next';
import { useNavigate, useParams } from 'react-router-dom';
import { RiseLoader } from 'react-spinners';

import type {
  CreateUserRequestDtoUserRequestCategoryEnum,
  CreateUserRequestDtoUserRequestStatusEnum,
} from '../../../shared/api';
import { Button, CenterContent } from '../../../shared/ui/common-styles.ts';
import { applyServerErrors } from '../../../shared/ui/form-errors.ts';
import { SelectField, TextField } from '../../../shared/ui/form-fields.tsx';
import { Spinner } from '../../../shared/ui/spinner.tsx';
import { useUserEnrollment } from '../hooks/use-user-enrollment.ts';
import { useCreateUserRequest, useUpdateUserRequest, useUserRequests } from '../hooks/use-user-requests.ts';
import { requestSchema } from '../model/request-schema.ts';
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
    validationSchema: requestSchema,
    onSubmit: (values, helpers) => {
      if (!studentOnSchoolYear) return;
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
      const handlers = {
        onSuccess: backToActivity,
        onError: (error: unknown) => applyServerErrors(helpers, Object.keys(values), error),
      };
      if (requestId) {
        updateRequest({ id: Number(requestId), changes: { ...changes, id: Number(requestId) } }, handlers);
      } else {
        createRequest(changes, handlers);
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
        <TextField name="userRequestTitle" label={t('Title')} />

        <TextField name="userRequestDescription" label={t('Description')} />

        <TextField name="userRequestQuantity" label={t('Quantity')} type="number" />

        <TextField name="userRequestCostPerUnit" label={t('Price per unit')} type="number" />

        <TextField name="userRequestStoreInfo" label={t('Store')} />

        <SelectField name="userRequestStatus" label={t('Status')}>
          <option value="approved">{t('Approved')}</option>
          <option value="pending">{t('Pending')}</option>
          <option value="rejected">{t('Rejected')}</option>
        </SelectField>

        <SelectField name="userRequestCategory" label={t('Category')}>
          <option value="sportsequipment">{t('Sports equipment')}</option>
          <option value="other">{t('Other')}</option>
        </SelectField>

        <CenterContent>
          <Button type="submit">{t('Confirm')}</Button>
        </CenterContent>
      </Form>
    </FormikProvider>
  );
}
