import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import i18n from 'i18next';

import { CreateUserRequestDto, UpdateUserRequestDto, UserRequestResponse } from '../../../shared/api';
import { toastError, toastSuccess } from '../../../shared/utils/toast.ts';
import {
  createUserRequest,
  deleteUserRequest,
  getUserRequests,
  updateUserRequest,
  userRequestKeys,
} from '../api/user-request.api.ts';

export function useUserRequests(studentOnSchoolYearId: number | undefined) {
  return useQuery({
    queryKey: userRequestKeys.forEnrollment(studentOnSchoolYearId ?? 0),
    queryFn: () => getUserRequests(studentOnSchoolYearId ?? 0),
    enabled: studentOnSchoolYearId !== undefined,
  });
}

/** Requests of a user's school year, split into those tied to one activity and those that are not. */
export function splitRequests(requests: UserRequestResponse[] | undefined) {
  const all = requests ?? [];
  return {
    userRequests: all.filter((request) => !request.studentOnActivityId),
    activityRequests: all.filter((request) => request.studentOnActivityId),
  };
}

function useUserRequestMutation<TVariables>(
  mutationFn: (variables: TVariables) => Promise<unknown>,
  successMessage: string,
) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn,
    onSuccess: async () => {
      await queryClient.invalidateQueries(userRequestKeys.all);
      toastSuccess(i18n.t(successMessage));
    },
    onError: () => toastError(i18n.t('Error, try again')),
  });
}

export const useCreateUserRequest = () =>
  useUserRequestMutation((request: CreateUserRequestDto) => createUserRequest(request), 'Operation successful');

export const useUpdateUserRequest = () =>
  useUserRequestMutation(
    ({ id, changes }: { id: number; changes: UpdateUserRequestDto }) => updateUserRequest(id, changes),
    'Operation successful',
  );

export const useDeleteUserRequest = () =>
  useUserRequestMutation((id: number) => deleteUserRequest(id), 'Request deleted');
