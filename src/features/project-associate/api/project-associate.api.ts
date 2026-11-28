import {
  client,
  type CreateProjectAssociateDto,
  queryRoots,
  request,
  type UpdateProjectAssociateDto,
} from '../../../shared/api';

export const projectAssociateKeys = {
  all: [queryRoots.projectAssociate] as const,
  lists: () => [...projectAssociateKeys.all, 'list'] as const,
  list: (page: number, query: string) => [...projectAssociateKeys.lists(), { page, query }] as const,
  detail: (id: number) => [...projectAssociateKeys.all, 'detail', id] as const,
};

export const getProjectAssociates = (page: number, query: string, signal?: AbortSignal) =>
  request(client.projectAssociate.projectAssociateControllerFindAll(query, page, undefined, { signal }));

export const getProjectAssociate = (id: number) =>
  request(client.projectAssociate.projectAssociateControllerFindOne(id));

export const createProjectAssociate = (associate: CreateProjectAssociateDto) =>
  request(client.projectAssociate.projectAssociateControllerCreate(associate));

export const updateProjectAssociate = (id: number, associate: UpdateProjectAssociateDto) =>
  request(client.projectAssociate.projectAssociateControllerUpdate(id, associate));
