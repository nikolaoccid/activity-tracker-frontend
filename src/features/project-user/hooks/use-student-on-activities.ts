import { useQuery } from '@tanstack/react-query';
import i18n from 'i18next';

import { api } from '../../../shared/api';
import { toastError } from '../../../shared/utils/toast.ts';

export const useStudentOnActivities = (studentOnSchoolYearId: number | undefined) => {
  return useQuery({
    queryKey: ['getStudentOnActivities', studentOnSchoolYearId],
    enabled: studentOnSchoolYearId !== undefined,
    queryFn: async () => {
      try {
        return await api.getStudentOnActivity(studentOnSchoolYearId);
      } catch (e) {
        toastError(i18n.t('Error fetching activities'));
        return null;
      }
    },
  });
};
