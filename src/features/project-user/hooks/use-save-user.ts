import { useMutation, useQueryClient } from '@tanstack/react-query';
import i18n from 'i18next';

import { CreateProjectUserDto, queryRoots } from '../../../shared/api';
import { toastError, toastSuccess } from '../../../shared/utils/toast.ts';
import { createUser, projectUserKeys, updateUser } from '../api/project-user.api.ts';

/** Creates a user, or updates the one given by `id`. */
export function useSaveUser() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, user }: { id?: number; user: CreateProjectUserDto }) =>
      id === undefined ? createUser(user) : updateUser(id, { ...user, id }),
    onSuccess: async (_, { id }) => {
      await Promise.all(
        [projectUserKeys.all, [queryRoots.statistics]].map((key) => queryClient.invalidateQueries(key)),
      );
      toastSuccess(i18n.t(id === undefined ? 'User created succesfully' : "User's data updated"));
    },
    onError: (_, { id }) =>
      toastError(
        i18n.t(id === undefined ? 'User not created succesfully, try again' : "User's data not updated, try again"),
      ),
  });
}
