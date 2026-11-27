import { useMutation, useQueryClient } from '@tanstack/react-query';
import i18n from 'i18next';

import { toastError, toastSuccess } from '../../../shared/utils/toast.ts';
import { deleteSchoolYear, schoolYearKeys } from '../api/school-year.api.ts';

export function useDeleteSchoolYear() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteSchoolYear,
    onSuccess: async () => {
      await queryClient.invalidateQueries(schoolYearKeys.all);
      toastSuccess(i18n.t('The academic year was deleted successfully'));
    },
    onError: () => toastError(i18n.t('Error deleting the academic year')),
  });
}
