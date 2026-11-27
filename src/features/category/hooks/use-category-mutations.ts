import { useMutation, useQueryClient } from '@tanstack/react-query';
import i18n from 'i18next';

import { CategoryDto } from '../../../shared/api';
import { toastError, toastSuccess } from '../../../shared/utils/toast.ts';
import { categoryKeys, createCategory, deleteCategory, updateCategory } from '../api/category.api.ts';

function useCategoryMutation<TVariables>(mutationFn: (variables: TVariables) => Promise<unknown>) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn,
    onSuccess: async () => {
      await queryClient.invalidateQueries(categoryKeys.all);
      toastSuccess(i18n.t('Operation successful'));
    },
    onError: () => toastError(i18n.t('Error, try again')),
  });
}

export const useSaveCategory = () =>
  useCategoryMutation(({ id, category }: { id?: number; category: CategoryDto }) =>
    id === undefined ? createCategory(category) : updateCategory(id, category),
  );

export const useDeleteCategory = () => useCategoryMutation(deleteCategory);
