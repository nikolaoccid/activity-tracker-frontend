import { useResourceMutation } from '../../../shared/api/use-resource-mutation.ts';
import { deleteSchoolYear, schoolYearKeys } from '../api/school-year.api.ts';

export const useDeleteSchoolYear = () =>
  useResourceMutation({
    mutationFn: deleteSchoolYear,
    invalidate: [schoolYearKeys.all],
    success: 'The academic year was deleted successfully',
    error: 'Error deleting the academic year',
  });
