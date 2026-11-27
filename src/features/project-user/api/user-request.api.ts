import { client, type CreateUserRequestDto, queryRoots, request, type UpdateUserRequestDto } from '../../../shared/api';

/** Purchase requests a user makes for an activity or for the school year. */
export const userRequestKeys = {
  all: [queryRoots.userRequest] as const,
  forEnrollment: (studentOnSchoolYearId: number) => [...userRequestKeys.all, studentOnSchoolYearId] as const,
};

export const getUserRequests = (studentOnSchoolYearId: number) =>
  request(client.userRequests.userRequestControllerFindAll(100, undefined, studentOnSchoolYearId));

export const createUserRequest = (userRequest: CreateUserRequestDto) =>
  request(client.userRequests.userRequestControllerCreate(userRequest));

export const updateUserRequest = (id: number, userRequest: UpdateUserRequestDto) =>
  request(client.userRequests.userRequestControllerUpdate(id, userRequest));

export const deleteUserRequest = (id: number) => request(client.userRequests.userRequestControllerRemove(id));
