import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useParams } from 'react-router-dom';
import { PuffLoader } from 'react-spinners';

import { ActivityDetailResponse } from '../../../shared/api';
import { Card, CardBody, CardHeader } from '../../../shared/ui/card.tsx';
import { Input } from '../../../shared/ui/form-fields.tsx';
import { SearchField } from '../../../shared/ui/search-field.tsx';
import { Spinner } from '../../../shared/ui/spinner.tsx';
import { colors } from '../../../shared/ui/theme.ts';
import { backendFormattedDate } from '../../../shared/utils/backend-formatted-date.ts';
import { frontendFormattedDate } from '../../../shared/utils/frontend-formatted-date.ts';
import { useScrollToTop } from '../../../shared/utils/use-scroll-to-top.ts';
import { useActivities } from '../../activity';
import { ActivityPicker, type Choice } from '../components/wizard/activity-picker.tsx';
import { ChosenActivities } from '../components/wizard/chosen-activities.tsx';
import { StepForm } from '../components/wizard/step-form.tsx';
import { WizardFooter } from '../components/wizard/wizard-footer.tsx';
import { WizardShell } from '../components/wizard/wizard-shell.tsx';
import { useActivityEnrollments, useEnrollOnActivity } from '../hooks/use-activity-enrollments.ts';
import { useUserEnrollment } from '../hooks/use-user-enrollment.ts';
import { stepPath } from '../model/enrollment-steps.ts';

/**
 * Step 3, in two stages: first only which activities (tick), then when the child starts and what they pay for each.
 * Skipping is fine: enrolling a child without any activity is a normal outcome.
 */
export function WizardActivitiesStep() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { startYear } = useParams();
  const { schoolYear, user, enrollment, isLoading } = useUserEnrollment();
  const { data: attending } = useActivityEnrollments(enrollment?.id);
  const { mutateAsync: enrollOnActivity, isLoading: isEnrolling } = useEnrollOnActivity();
  const [stage, setStage] = useState<'pick' | 'details'>('pick');
  const [query, setQuery] = useState<string | undefined>(undefined);
  const [date, setDate] = useState(frontendFormattedDate());
  const [chosen, setChosen] = useState<Record<number, Choice>>({});
  const [known, setKnown] = useState<ActivityDetailResponse[]>([]);
  const { data: activities } = useActivities(
    { query, status: 'active', schoolYearId: schoolYear?.id, studentOnSchoolYearId: enrollment?.id },
    schoolYear !== undefined && enrollment !== undefined && enrollment !== null,
  );
  useScrollToTop(stage);
  const userUrl = `/${startYear}/users/${user?.id}`;
  const afterActivities = stepPath(startYear, user?.id, 'requests');
  const toggle = (id: number) => {
    const activity = activities?.find((candidate) => candidate.id === id);
    if (activity) setKnown((current) => [...current.filter((c) => c.id !== id), activity]);
    setChosen((current) =>
      id in current
        ? Object.fromEntries(Object.entries(current).filter(([key]) => Number(key) !== id))
        : { ...current, [id]: { actualPrice: 0 } },
    );
  };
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
    navigate(afterActivities);
  };
  if (isLoading || isEnrolling) return <Spinner SpinnerComponent={PuffLoader} color={colors.blue500} />;
  const picked = Object.keys(chosen).length;
  const details = stage === 'details';
  const skip = () => navigate(attending && attending.length > 0 ? afterActivities : userUrl);
  return (
    <WizardShell
      step="activities"
      headerText={`${user?.childName ?? ''} ${user?.childSurname ?? ''}`}
      title={details ? t('When and for how much?') : t('Choose activities')}
      lead={
        details
          ? t('Set when the user starts and what they actually pay for each activity.')
          : t('Tick every activity the user will attend. You can skip this and add activities later.')
      }
    >
      {!enrollment ? (
        <Card>
          <CardBody>{t('Enrol the user on the school year first.')}</CardBody>
        </Card>
      ) : details ? (
        <StepForm as="div">
          <Card>
            <CardBody>
              <label htmlFor="enrollmentDate">{t('Enrollment date')}</label>
              <Input id="enrollmentDate" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            </CardBody>
          </Card>
          <Card>
            <CardHeader>
              <h2>{t('Actual activity price (EUR)')}</h2>
            </CardHeader>
            <ChosenActivities
              activities={known}
              chosen={chosen}
              onPrice={(id, actualPrice) => setChosen({ ...chosen, [id]: { actualPrice } })}
            />
          </Card>
        </StepForm>
      ) : (
        <StepForm as="div">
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
              <ActivityPicker activities={activities ?? []} chosen={chosen} onToggle={toggle} />
            )}
          </Card>
        </StepForm>
      )}
      <WizardFooter
        back={{
          label: t('Back'),
          onClick: () => (details ? setStage('pick') : navigate(stepPath(startYear, user?.id, 'enroll'))),
        }}
        next={
          details
            ? { label: t('Add {{count}} and continue', { count: picked }), onClick: save }
            : picked > 0
            ? { label: t('Next'), onClick: () => setStage('details') }
            : { label: t('Skip'), onClick: skip }
        }
      />
    </WizardShell>
  );
}
