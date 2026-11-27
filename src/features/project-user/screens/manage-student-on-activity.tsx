import styled from '@emotion/styled';
import { ChangeEventHandler, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { PuffLoader } from 'react-spinners';

import { ActivityDetailResponse } from '../../../shared/api';
import { CenterContent, PageContainer } from '../../../shared/ui/common-styles.ts';
import { Input } from '../../../shared/ui/form-fields.tsx';
import { Spinner } from '../../../shared/ui/spinner.tsx';
import { colors } from '../../../shared/ui/theme.ts';
import { backendFormattedDate } from '../../../shared/utils/backend-formatted-date.ts';
import { frontendFormattedDate } from '../../../shared/utils/frontend-formatted-date.ts';
import { useActivities } from '../../activity';
import { StudentOnActivityTable } from '../components/student-on-activity-table.tsx';
import { useEnrollOnActivity } from '../hooks/use-activity-enrollments.ts';
import { useUserEnrollment } from '../hooks/use-user-enrollment.ts';

const Section = styled.div`
  display: flex;
  width: 100%;
  flex-direction: column;
  gap: 5px;
  padding: 10px 25px 0 25px;
`;
const ContentContainer = styled(PageContainer)`
  width: 100%;
`;
export const ManageStudentOnActivity = ({ query }: { query?: string }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { schoolYear, enrollment: studentOnSchoolYear, isLoading: isLoadingUser } = useUserEnrollment();
  const { mutate: enrollOnActivity, isLoading: isEnrolling } = useEnrollOnActivity();
  const { data: activities, isLoading: isLoadingActivities } = useActivities(
    { query, status: 'active', schoolYearId: schoolYear?.id, studentOnSchoolYearId: studentOnSchoolYear?.id },
    schoolYear !== undefined && studentOnSchoolYear !== undefined,
  );
  const [enrollmentDate, setEnrollmentDate] = useState(frontendFormattedDate());
  const [actualActivityPrice, setActualActivityPrice] = useState(0);

  const handleActivityClick = (activity: ActivityDetailResponse) =>
    studentOnSchoolYear &&
    enrollOnActivity(
      {
        activityId: activity.id,
        activityStatus: 'active',
        actualActivityCost: actualActivityPrice,
        studentOnSchoolYearId: studentOnSchoolYear.id,
        enrollmentDate: backendFormattedDate(enrollmentDate).toISOString(),
      },
      { onSuccess: () => navigate(-1) },
    );
  const handleDateChange: ChangeEventHandler<HTMLInputElement> = (event) => {
    setEnrollmentDate(event.target.value);
  };

  if (isLoadingUser || isEnrolling || isLoadingActivities) {
    return <Spinner SpinnerComponent={PuffLoader} color={colors.blue500} />;
  }
  return (
    <ContentContainer>
      <CenterContent>
        <Section>
          <label htmlFor="enrollmentDate">{t('Enrollment date')}</label>
          <Input id="enrollmentDate" type="date" value={enrollmentDate} onChange={handleDateChange} />
        </Section>
        <Section>
          <label htmlFor="actualActivityPrice">{t('Actual activity price (EUR)')}</label>
          <Input
            id="actualActivityPrice"
            type="number"
            value={actualActivityPrice}
            onChange={(e) => setActualActivityPrice(Number(e.target.value) || 0)}
          />
        </Section>

        <StudentOnActivityTable activities={activities} onActivityClick={handleActivityClick} />
      </CenterContent>
    </ContentContainer>
  );
};
