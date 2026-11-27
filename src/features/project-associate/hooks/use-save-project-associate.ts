import { useMutation, useQueryClient } from '@tanstack/react-query';
import i18n from 'i18next';

import { CreateProjectAssociateDto, queryRoots } from '../../../shared/api';
import { toastError, toastSuccess } from '../../../shared/utils/toast.ts';
import { createProjectAssociate, projectAssociateKeys, updateProjectAssociate } from '../api/project-associate.api.ts';

export function useSaveProjectAssociate() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, associate }: { id?: number; associate: CreateProjectAssociateDto }) =>
      id === undefined ? createProjectAssociate(associate) : updateProjectAssociate(id, { ...associate, id }),
    onSuccess: async (_, { id }) => {
      await Promise.all(
        [projectAssociateKeys.all, [queryRoots.statistics]].map((key) => queryClient.invalidateQueries(key)),
      );
      toastSuccess(i18n.t(id === undefined ? 'Associate successfully created' : 'Associate successfully updated'));
    },
    onError: () => toastError(i18n.t('Error, try again')),
  });
}
