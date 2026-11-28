import { type CategoryDto, client, queryRoots, request } from '../../../shared/api';

export const categoryKeys = {
  all: [queryRoots.category] as const,
  lists: () => [...categoryKeys.all, 'list'] as const,
  list: (page: number, query: string) => [...categoryKeys.lists(), { page, query }] as const,
  options: () => [...categoryKeys.all, 'options'] as const,
  detail: (id: number) => [...categoryKeys.all, 'detail', id] as const,
};

export const getCategories = (page: number, query: string, signal?: AbortSignal) =>
  request(client.category.categoryControllerFindAll(query, page, undefined, { signal }));

/** Categories for select boxes (the backend caps the list at its page limit). */
export const getCategoryOptions = () => request(client.category.categoryControllerGetAllCategories(100));

export const getCategory = (id: number) => request(client.category.categoryControllerFindOne(id));

export const createCategory = (category: CategoryDto) => request(client.category.categoryControllerCreate(category));

export const updateCategory = (id: number, category: CategoryDto) =>
  request(client.category.categoryControllerUpdate(id, category));

export const deleteCategory = (id: number) => request(client.category.categoryControllerRemove(id));
