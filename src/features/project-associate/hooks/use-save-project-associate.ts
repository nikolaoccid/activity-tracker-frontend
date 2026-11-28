import { CreateProjectAssociateDto, queryRoots } from '../../../shared/api';
import { useResourceMutation } from '../../../shared/api/use-resource-mutation.ts';
import { createProjectAssociate, projectAssociateKeys, updateProjectAssociate } from '../api/project-associate.api.ts';

export const useSaveProjectAssociate = () =>
  useResourceMutation({
    mutationFn: ({ id, associate }: { id?: number; associate: CreateProjectAssociateDto }) =>
      id === undefined ? createProjectAssociate(associate) : updateProjectAssociate(id, { ...associate, id }),
    invalidate: [projectAssociateKeys.all, [queryRoots.statistics]],
    success: ({ id }) => (id === undefined ? 'Associate successfully created' : 'Associate successfully updated'),
  });
