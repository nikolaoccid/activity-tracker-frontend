import { type Category, type CategoryDto, client, type Paginated, queryRoots, request } from '../../../shared/api';

export const categoryKeys = {
  all: [queryRoots.category] as const,
  lists: () => [...categoryKeys.all, 'list'] as const,
  list: (page: number, query: string) => [...categoryKeys.lists(), { page, query }] as const,
  options: () => [...categoryKeys.all, 'options'] as const,
  detail: (id: number) => [...categoryKeys.all, 'detail', id] as const,
};

export const getCategories = (page: number, query: string) =>
  request<Paginated<Category>>(client.category.categoryControllerFindAll(undefined, page, query));

/** Every category, unpaginated, for select boxes. */
export const getCategoryOptions = () => request<Category[]>(client.category.categoryControllerGetAllCategories());

export const getCategory = (id: number) => request<Category>(client.category.categoryControllerFindOne(id.toString()));

export const createCategory = (category: CategoryDto) =>
  request<Category>(client.category.categoryControllerCreate(category));

export const updateCategory = (id: number, category: CategoryDto) =>
  request<Category>(client.category.categoryControllerUpdate(id.toString(), category));

export const deleteCategory = (id: number) => request<void>(client.category.categoryControllerRemove(id.toString()));
