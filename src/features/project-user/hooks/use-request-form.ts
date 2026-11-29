import { useFormik } from 'formik';

import type {
  CreateUserRequestDtoUserRequestCategoryEnum,
  CreateUserRequestDtoUserRequestStatusEnum,
} from '../../../shared/api';
import { applyServerErrors } from '../../../shared/ui/form-errors.ts';
import { requestSchema } from '../model/request-schema.ts';
import { useUserEnrollment } from './use-user-enrollment.ts';
import { useCreateUserRequest, useUpdateUserRequest, useUserRequests } from './use-user-requests.ts';

interface RequestFormOptions {
  /** The attendance (student on activity) the request is for. */
  activityId: number;
  /** Set to edit an existing request instead of adding one. */
  requestId?: number;
  /** Called after a successful save. */
  onDone: () => void;
}

/** The purchase-request form state, shared by the edit sheet and the wizard's last step. */
export function useRequestForm({ activityId, requestId, onDone }: RequestFormOptions) {
  const { enrollment: studentOnSchoolYear } = useUserEnrollment();
  const { data: userRequests } = useUserRequests(studentOnSchoolYear?.id);
  const userRequest = userRequests?.find((request) => request.id === requestId);
  const { mutate: createRequest, isLoading: isCreating } = useCreateUserRequest();
  const { mutate: updateRequest, isLoading: isUpdating } = useUpdateUserRequest();
  const formik = useFormik({
    initialValues: {
      userRequestStatus: userRequest?.userRequestStatus ?? 'approved',
      userRequestCategory: userRequest?.userRequestCategory ?? 'sportsequipment',
      userRequestTitle: userRequest?.userRequestTitle ?? '',
      userRequestDescription: userRequest?.userRequestDescription ?? '',
      userRequestQuantity: userRequest?.userRequestQuantity ?? 1,
      userRequestCostPerUnit: userRequest?.userRequestCostPerUnit ?? 0,
      userRequestStoreInfo: userRequest?.userRequestStoreInfo ?? '',
    },
    validationSchema: requestSchema,
    enableReinitialize: true,
    onSubmit: (values, helpers) => {
      if (!studentOnSchoolYear) return;
      const changes = {
        studentOnActivityId: activityId,
        studentOnSchoolYearId: studentOnSchoolYear.id,
        userRequestStatus: values.userRequestStatus as CreateUserRequestDtoUserRequestStatusEnum,
        userRequestCategory: values.userRequestCategory as CreateUserRequestDtoUserRequestCategoryEnum,
        userRequestTitle: values.userRequestTitle,
        userRequestDescription: values.userRequestDescription,
        userRequestQuantity: values.userRequestQuantity ? values.userRequestQuantity : undefined,
        userRequestCostPerUnit: values.userRequestCostPerUnit as number,
        userRequestStoreInfo: values.userRequestStoreInfo,
      };
      const handlers = {
        onSuccess: () => {
          helpers.resetForm();
          onDone();
        },
        onError: (error: unknown) => applyServerErrors(helpers, Object.keys(values), error),
      };
      if (requestId) updateRequest({ id: requestId, changes: { ...changes, id: requestId } }, handlers);
      else createRequest(changes, handlers);
    },
  });
  return { formik, isSaving: isCreating || isUpdating };
}
