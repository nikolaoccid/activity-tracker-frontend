import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useParams } from 'react-router-dom';
import { PuffLoader } from 'react-spinners';

import { Card, CardBody, CardHeader } from '../../../shared/ui/card.tsx';
import { Input } from '../../../shared/ui/form-fields.tsx';
import { SearchField } from '../../../shared/ui/search-field.tsx';
import { Spinner } from '../../../shared/ui/spinner.tsx';
import { colors } from '../../../shared/ui/theme.ts';
import { backendFormattedDate } from '../../../shared/utils/backend-formatted-date.ts';
import { frontendFormattedDate } from '../../../shared/utils/frontend-formatted-date.ts';
import { useActivities } from '../../activity';
import { ActivityPicker, type Choice } from '../components/wizard/activity-picker.tsx';
import { StepForm } from '../components/wizard/step-form.tsx';
import { WizardFooter } from '../components/wizard/wizard-footer.tsx';
import { WizardShell } from '../components/wizard/wizard-shell.tsx';
import { useActivityEnrollments, useEnrollOnActivity } from '../hooks/use-activity-enrollments.ts';
import { useUserEnrollment } from '../hooks/use-user-enrollment.ts';
import { stepPath } from '../model/enrollment-steps.ts';

/** Step 3: tick every activity the child attends. Only activities the child is not already in are offered. */
export function WizardActivitiesStep() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { startYear } = useParams();
  const { schoolYear, user, enrollment, isLoading } = useUserEnrollment();
  const { data: attending } = useActivityEnrollments(enrollment?.id);
  const { mutateAsync: enrollOnActivity, isLoading: isEnrolling } = useEnrollOnActivity();
  const [query, setQuery] = useState<string | undefined>(undefined);
  const [date, setDate] = useState(frontendFormattedDate());
  const [chosen, setChosen] = useState<Record<number, Choice>>({});
  const { data: activities } = useActivities(
    { query, status: 'active', schoolYearId: schoolYear?.id, studentOnSchoolYearId: enrollment?.id },
    schoolYear !== undefined && enrollment !== undefined && enrollment !== null,
  );
  const toRequests = stepPath(startYear, user?.id, 'requests');
  const toggle = (id: number) =>
    setChosen((current) =>
      id in current
        ? Object.fromEntries(Object.entries(current).filter(([key]) => Number(key) !== id))
        : { ...current, [id]: { actualPrice: 0 } },
    );
  const save = async () => {
    if (!enrollment) return;
    for (const [id, { actualPrice }] of Object.entries(chosen)) {
      await enrollOnActivity({
        activityId: Number(id),
        activityStatus: 'active',
        actualActivityCost: actualPrice,
        studentOnSchoolYearId: enrollment.id,
        enrollmentDate: backendFormattedDate(date).toISOString(),
      });
    }
    navigate(toRequests);
  };
  if (isLoading || isEnrolling) return <Spinner SpinnerComponent={PuffLoader} color={colors.blue500} />;
  const picked = Object.keys(chosen).length;
  return (
    <WizardShell
      step="activities"
      headerText={`${user?.childName ?? ''} ${user?.childSurname ?? ''}`}
      title={t('Choose activities')}
      lead={t('Tick every activity the child will attend. You can add more later.')}
    >
      {!enrollment ? (
        <Card>
          <CardBody>{t('Enrol the child on the school year first.')}</CardBody>
        </Card>
      ) : (
        <StepForm as="div">
          <Card>
            <CardBody>
              <label htmlFor="enrollmentDate">{t('Enrollment date')}</label>
              <Input id="enrollmentDate" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            </CardBody>
          </Card>
          {attending && attending.length > 0 && (
            <Card>
              <CardBody>
                {t('Already attending')}: {attending.map((a) => a.activity?.activityName).join(', ')}
              </CardBody>
            </Card>
          )}
          <Card>
            <CardHeader>
              <h2>{t('Available activities')}</h2>
              <SearchField onSearch={(text) => setQuery(text || undefined)} />
            </CardHeader>
            {activities && activities.length === 0 ? (
              <CardBody>{t('No activities available to add')}</CardBody>
            ) : (
              <ActivityPicker
                activities={activities ?? []}
                chosen={chosen}
                onToggle={toggle}
                onPrice={(id, actualPrice) => setChosen({ ...chosen, [id]: { actualPrice } })}
              />
            )}
          </Card>
        </StepForm>
      )}
      <WizardFooter
        back={{ label: t('Back'), onClick: () => navigate(stepPath(startYear, user?.id, 'enroll')) }}
        next={{
          label: picked > 0 ? t('Add {{count}} and continue', { count: picked }) : t('Skip'),
          onClick: picked > 0 ? save : () => navigate(toRequests),
        }}
      />
    </WizardShell>
  );
}
