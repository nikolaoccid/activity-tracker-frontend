import { CreateProjectUserDto, queryRoots } from '../../../shared/api';
import { useResourceMutation } from '../../../shared/api/use-resource-mutation.ts';
import { createUser, projectUserKeys, updateUser } from '../api/project-user.api.ts';

/** Creates a user, or updates the one given by `id`. */
export const useSaveUser = () =>
  useResourceMutation({
    mutationFn: ({ id, user }: { id?: number; user: CreateProjectUserDto }) =>
      id === undefined ? createUser(user) : updateUser(id, { ...user, id }),
    invalidate: [projectUserKeys.all, [queryRoots.statistics]],
    success: ({ id }) => (id === undefined ? 'User created succesfully' : "User's data updated"),
    error: ({ id }) =>
      id === undefined ? 'User not created succesfully, try again' : "User's data not updated, try again",
  });
