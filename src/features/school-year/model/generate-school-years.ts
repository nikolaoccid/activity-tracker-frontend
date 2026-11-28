/**
 * School years offered when creating a new one: the five years before this one through the four after it,
 * minus those that already exist.
 */
export const generateSchoolYears = (existingSchoolYears: number[] = []): number[] => {
  const currentYear = new Date().getFullYear();
  const offered = Array.from({ length: 10 }, (_, i) => currentYear - 5 + i);
  return offered.filter((schoolYear) => !existingSchoolYears.includes(schoolYear));
};
