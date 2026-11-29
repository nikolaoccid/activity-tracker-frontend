import styled from '@emotion/styled';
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
import { useAllUsers, useEnrolledUsers } from '../hooks/use-enrolled-users.ts';
import { useReenrol } from '../hooks/use-reenrol.ts';

// Doubled selector: a global `input[type="search"] { box-sizing: content-box }` (specificity 0,1,1) would beat one class.
const SearchInput = styled(Input)`
  && {
    box-sizing: border-box;
    width: 100%;
  }
`;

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
  const { data: everyone, isInitialLoading: loadingEveryone } = useAllUsers(year?.id);
  const { data: now, isInitialLoading: loadingNow } = useEnrolledUsers(year?.id);
  const { data: activities } = useActivities({ status: 'active', schoolYearId: year?.id }, year !== undefined);
  const { mutate: reenrol, isLoading: isSaving } = useReenrol();
  const [chosen, setChosen] = useState<Set<number>>(new Set());
  const [activityChoice, setActivityChoice] = useState<Record<number, Choice>>({});
  const [date, setDate] = useState(frontendFormattedDate());
  const [search, setSearch] = useState('');
  const [stage, setStage] = useState<'children' | 'activities'>('children');
  useScrollToTop(stage);

  const enrolledNow = new Set((now ?? []).map((user) => user.id));
  const returning = (everyone ?? []).filter((user) => !enrolledNow.has(user.id));
  const needle = search.trim().toLowerCase();
  const visible = returning.filter((user) =>
    `${user.childName} ${user.childSurname} ${user.guardianName} ${user.guardianSurname}`
      .toLowerCase()
      .includes(needle),
  );
  const allVisibleChosen = visible.length > 0 && visible.every((user) => chosen.has(user.id));
  const usersUrl = `/${year?.startYear}/users`;
  const picked = returning.filter((user) => chosen.has(user.id));
  const submit = () =>
    year &&
    reenrol(
      {
        users: picked,
        fromSchoolYearId: previous?.id,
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

  if (loadingPrevious || loadingEveryone || loadingNow || isSaving) {
    return <Spinner SpinnerComponent={PuffLoader} color={colors.blue500} />;
  }
  const label = `${year?.startYear}/${year?.endYear}`;
  const choosing = stage === 'children';
  return (
    <PageFrame headerText={t('Enrol existing users')} bare>
      <div>
        <h2>{choosing ? t('Who are we enrolling?') : t('Add activities?')}</h2>
        <p>
          {choosing
            ? t('Users already in the database who are not yet enrolled in {{year}}.', { year: label })
            : t(
                'Optional: every user you picked joins the activities you tick. Their enrolment basis is copied from their last enrolment, if they have one.',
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
                disabled={visible.length === 0}
                onClick={() =>
                  setChosen(allVisibleChosen ? new Set() : new Set([...chosen, ...visible.map((u) => u.id)]))
                }
              >
                {allVisibleChosen ? t('Clear selection') : t('Select all')}
              </SecondaryButton>
            </CardHeader>
            {returning.length > 0 && (
              <CardBody>
                <SearchInput
                  type="search"
                  aria-label={t('Search')}
                  placeholder={t('Search')}
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </CardBody>
            )}
            {returning.length === 0 ? (
              <CardBody>{t('Everyone in the database is already enrolled in {{year}}.', { year: label })}</CardBody>
            ) : (
              <ChildPicker children={visible} chosen={chosen} onToggle={(id) => setChosen(toggled(chosen, id))} />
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
