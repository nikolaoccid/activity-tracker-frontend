import {
  client,
  type CreateProjectAssociateDto,
  type Paginated,
  type ProjectAssociate,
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

export const getProjectAssociates = (page: number, query: string) =>
  request<Paginated<ProjectAssociate>>(
    client.projectAssociate.projectAssociateControllerFindAll(undefined, page, query),
  );

export const getProjectAssociate = (id: number) =>
  request<ProjectAssociate>(client.projectAssociate.projectAssociateControllerFindOne(id.toString()));

export const createProjectAssociate = (associate: CreateProjectAssociateDto) =>
  request<ProjectAssociate>(client.projectAssociate.projectAssociateControllerCreate(associate));

export const updateProjectAssociate = (id: number, associate: UpdateProjectAssociateDto) =>
  request<ProjectAssociate>(client.projectAssociate.projectAssociateControllerUpdate(id.toString(), associate));
