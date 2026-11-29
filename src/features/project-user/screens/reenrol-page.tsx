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
import { useScrollToTop } from '../../../shared/utils/use-scroll-to-top.ts';
import { useActivities } from '../../activity';
import { useSchoolYear, useSelectedSchoolYear } from '../../school-year';
import { PageFrame } from '../../shell';
import { ChildPicker } from '../components/child-picker.tsx';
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
  const [stage, setStage] = useState<'children' | 'activities'>('children');
  useScrollToTop(stage);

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
  const choosing = stage === 'children';
  return (
    <PageFrame headerText={t('Re-enrol returning users')} bare>
      <div>
        <h2>{choosing ? t('Who is coming back?') : t('Add activities?')}</h2>
        <p>
          {choosing
            ? t('Users enrolled in {{previous}} who are not yet enrolled in {{year}}.', {
                previous: previousLabel,
                year: label,
              })
            : t(
                'Optional: every user you picked joins the activities you tick. Their enrolment basis is copied from last year.',
              )}
        </p>
      </div>
      <StepForm as="div">
        {choosing ? (
          <Card>
            <CardHeader>
              <h2>{t('Users')}</h2>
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
        ) : (
          <>
            <Card>
              <CardHeader>
                <h2>{t('Activities')}</h2>
              </CardHeader>
              <ActivityPicker
                activities={activities ?? []}
                chosen={activityChoice}
                onToggle={toggleActivity}
                onPrice={(id, actualPrice) => setActivityChoice({ ...activityChoice, [id]: { actualPrice } })}
              />
            </Card>
            <Card>
              <CardBody>
                <label htmlFor="enrollmentDate">{t('Enrollment date')}</label>
                <Input id="enrollmentDate" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
              </CardBody>
            </Card>
          </>
        )}
      </StepForm>
      <WizardFooter
        back={{
          label: choosing ? t('Cancel') : t('Back'),
          onClick: () => (choosing ? navigate(usersUrl) : setStage('children')),
        }}
        next={
          choosing
            ? {
                label: t('Next ({{count}})', { count: picked.length }),
                onClick: () => setStage('activities'),
                disabled: picked.length === 0,
              }
            : { label: t('Enrol selected ({{count}})', { count: picked.length }), onClick: submit }
        }
      />
    </PageFrame>
  );
}
