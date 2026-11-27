import {
  client,
  type CreateUserRequestDto,
  queryRoots,
  request,
  type UpdateUserRequestDto,
  type UserRequest,
} from '../../../shared/api';

/** Purchase requests a user makes for an activity or for the school year. */
export const userRequestKeys = {
  all: [queryRoots.userRequest] as const,
  forEnrollment: (studentOnSchoolYearId: number) => [...userRequestKeys.all, studentOnSchoolYearId] as const,
};

export const getUserRequests = (studentOnSchoolYearId: number) =>
  request<UserRequest[]>(client.userRequests.userRequestControllerFindAll(undefined, studentOnSchoolYearId));

export const createUserRequest = (userRequest: CreateUserRequestDto) =>
  request<UserRequest>(client.userRequests.userRequestControllerCreate(userRequest));

export const updateUserRequest = (id: number, userRequest: UpdateUserRequestDto) =>
  request<UserRequest>(client.userRequests.userRequestControllerUpdate(id.toString(), userRequest));

export const deleteUserRequest = (id: number) =>
  request<void>(client.userRequests.userRequestControllerRemove(id.toString()));
