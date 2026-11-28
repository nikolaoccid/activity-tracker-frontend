import { useQuery } from '@tanstack/react-query';

import { CreateUserRequestDto, UpdateUserRequestDto, UserRequestResponse } from '../../../shared/api';
import { useResourceMutation } from '../../../shared/api/use-resource-mutation.ts';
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

export const useCreateUserRequest = () =>
  useResourceMutation({
    mutationFn: (request: CreateUserRequestDto) => createUserRequest(request),
    invalidate: [userRequestKeys.all],
    success: 'Operation successful',
  });

export const useUpdateUserRequest = () =>
  useResourceMutation({
    mutationFn: ({ id, changes }: { id: number; changes: UpdateUserRequestDto }) => updateUserRequest(id, changes),
    invalidate: [userRequestKeys.all],
    success: 'Operation successful',
  });

export const useDeleteUserRequest = () =>
  useResourceMutation({
    mutationFn: (id: number) => deleteUserRequest(id),
    invalidate: [userRequestKeys.all],
    success: 'Request deleted',
  });
