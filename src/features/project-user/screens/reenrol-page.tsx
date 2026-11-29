import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { PuffLoader } from 'react-spinners';

import { Card, CardBody, CardHeader } from '../../../shared/ui/card.tsx';
import { SecondaryButton } from '../../../shared/ui/common-styles.ts';
import { Input } from '../../../shared/ui/form-fields.tsx';
import { Spinner } from '../../../shared/ui/spinner.tsx';
import { colors } from '../../../shared/ui/theme.ts';
import { frontendFormattedDate } from '../../../shared/utils/frontend-formatted-date.ts';
import { useActivities } from '../../activity';
import { useSchoolYear, useSelectedSchoolYear } from '../../school-year';
import { ChildPicker } from '../components/child-picker.tsx';
import { PageFrame } from '../components/page-frame.tsx';
import { ActivityPicker, type Choice } from '../components/wizard/activity-picker.tsx';
import { StepForm } from '../components/wizard/step-form.tsx';
import { WizardFooter } from '../components/wizard/wizard-footer.tsx';
import { useEnrolledUsers } from '../hooks/use-enrolled-users.ts';
import { useReenrol } from '../hooks/use-reenrol.ts';

const toggled = <T,>(items: Set<T>, item: T) => {
  const next = new Set(items);
  if (!next.delete(item)) next.add(item);
  return next;
};

/** Each year the same children come back: tick them, optionally pick shared activities, enrol everyone in one go. */
export function ReenrolPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { data: year } = useSelectedSchoolYear();
  // isInitialLoading, not isLoading: a disabled query (no previous school year) stays "loading" forever in react-query v4
  const { data: previous, isInitialLoading: loadingPrevious } = useSchoolYear(year ? year.startYear - 1 : undefined);
  const { data: before, isInitialLoading: loadingBefore } = useEnrolledUsers(previous?.id);
  const { data: now, isInitialLoading: loadingNow } = useEnrolledUsers(year?.id);
  const { data: activities } = useActivities({ status: 'active', schoolYearId: year?.id }, year !== undefined);
  const { mutate: reenrol, isLoading: isSaving } = useReenrol();
  const [chosen, setChosen] = useState<Set<number>>(new Set());
  const [activityChoice, setActivityChoice] = useState<Record<number, Choice>>({});
  const [date, setDate] = useState(frontendFormattedDate());

  const enrolledNow = new Set((now ?? []).map((user) => user.id));
  const returning = (before ?? []).filter((user) => !enrolledNow.has(user.id));
  const usersUrl = `/${year?.startYear}/users`;
  const picked = returning.filter((user) => chosen.has(user.id));
  const submit = () =>
    year &&
    previous &&
    reenrol(
      {
        users: picked,
        fromSchoolYearId: previous.id,
        toSchoolYearId: year.id,
        date,
        activities: Object.entries(activityChoice).map(([id, { actualPrice }]) => ({
          activityId: Number(id),
          actualPrice,
        })),
      },
      { onSuccess: () => navigate(usersUrl) },
    );
  const toggleActivity = (id: number) =>
    setActivityChoice((current) =>
      id in current
        ? Object.fromEntries(Object.entries(current).filter(([key]) => Number(key) !== id))
        : { ...current, [id]: { actualPrice: 0 } },
    );

  if (loadingPrevious || loadingBefore || loadingNow || isSaving) {
    return <Spinner SpinnerComponent={PuffLoader} color={colors.blue500} />;
  }
  const label = `${year?.startYear}/${year?.endYear}`;
  const previousLabel = previous ? `${previous.startYear}/${previous.endYear}` : '';
  return (
    <PageFrame headerText={t('Re-enrol returning children')} bare>
      <div>
        <h2>{t('Re-enrol returning children')}</h2>
        <p>
          {t(
            'Children enrolled in {{previous}} who are not yet enrolled in {{year}}. Their enrolment basis is copied from last year.',
            {
              previous: previousLabel,
              year: label,
            },
          )}
        </p>
      </div>
      <StepForm as="div">
        <Card>
          <CardHeader>
            <h2>
              {t('Children')} ({picked.length}/{returning.length})
            </h2>
            <SecondaryButton
              type="button"
              disabled={returning.length === 0}
              onClick={() =>
                setChosen(picked.length === returning.length ? new Set() : new Set(returning.map((u) => u.id)))
              }
            >
              {picked.length === returning.length && returning.length > 0 ? t('Clear selection') : t('Select all')}
            </SecondaryButton>
          </CardHeader>
          {returning.length === 0 ? (
            <CardBody>
              {previous
                ? t('Everyone from {{previous}} is already enrolled in {{year}}.', {
                    previous: previousLabel,
                    year: label,
                  })
                : t('There is no previous school year to re-enrol from.')}
            </CardBody>
          ) : (
            <ChildPicker children={returning} chosen={chosen} onToggle={(id) => setChosen(toggled(chosen, id))} />
          )}
        </Card>
        {picked.length > 0 && (
          <>
            <Card>
              <CardBody>
                <label htmlFor="enrollmentDate">{t('Enrollment date')}</label>
                <Input id="enrollmentDate" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
              </CardBody>
            </Card>
            <Card>
              <CardHeader>
                <h2>{t('Activities for all selected children (optional)')}</h2>
              </CardHeader>
              <ActivityPicker
                activities={activities ?? []}
                chosen={activityChoice}
                onToggle={toggleActivity}
                onPrice={(id, actualPrice) => setActivityChoice({ ...activityChoice, [id]: { actualPrice } })}
              />
            </Card>
          </>
        )}
      </StepForm>
      <WizardFooter
        back={{ label: t('Cancel'), onClick: () => navigate(usersUrl) }}
        next={{
          label: t('Enrol selected ({{count}})', { count: picked.length }),
          onClick: submit,
          disabled: picked.length === 0,
        }}
      />
    </PageFrame>
  );
}
