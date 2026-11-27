import { CategoryDto } from '../../../shared/api';
import { useResourceMutation } from '../../../shared/api/use-resource-mutation.ts';
import { categoryKeys, createCategory, deleteCategory, updateCategory } from '../api/category.api.ts';

export const useSaveCategory = () =>
  useResourceMutation({
    mutationFn: ({ id, category }: { id?: number; category: CategoryDto }) =>
      id === undefined ? createCategory(category) : updateCategory(id, category),
    invalidate: [categoryKeys.all],
    success: 'Operation successful',
  });

export const useDeleteCategory = () =>
  useResourceMutation({ mutationFn: deleteCategory, invalidate: [categoryKeys.all], success: 'Operation successful' });
