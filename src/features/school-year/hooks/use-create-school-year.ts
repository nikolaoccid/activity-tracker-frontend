import { useMutation, useQueryClient } from '@tanstack/react-query';
import i18n from 'i18next';
import { useNavigate } from 'react-router-dom';

import { isApiError } from '../../../shared/api';
import { toastError, toastSuccess } from '../../../shared/utils/toast.ts';
import { createSchoolYear, schoolYearKeys } from '../api/school-year.api.ts';

export function useCreateSchoolYear() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: createSchoolYear,
    onSuccess: async ({ startYear, endYear }) => {
      toastSuccess(i18n.t('Successfully created academic year {{startYear}}/{{endYear}}', { startYear, endYear }));
      await queryClient.invalidateQueries(schoolYearKeys.all);
      navigate('/school-year');
    },
    onError: () => toastError(i18n.t('Could not create academic year')),
  });

  const errorMessages = isApiError(mutation.error) ? mutation.error.messages : [];
  return { isLoading: mutation.isLoading, createSchoolYear: mutation.mutate, errorMessages };
}
