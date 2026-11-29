import { useTranslation } from 'react-i18next';
import { useNavigate, useParams } from 'react-router-dom';
import { PropagateLoader } from 'react-spinners';

import { Pill } from '../../../shared/ui/pill.tsx';
import { Spinner } from '../../../shared/ui/spinner.tsx';
import { colors } from '../../../shared/ui/theme.ts';
import { useDeleteActivity } from '../../activity';
import { useSelectedSchoolYear } from '../../school-year';
import { PageFrame, ProfileHeading } from '../../shell';
import { AssociateActivitiesCard } from '../components/associate-activities-card.tsx';
import { AssociateDetailsCard } from '../components/associate-details-card.tsx';
import { AssociatePageFlyouts } from '../components/associate-page-flyouts.tsx';
import { useProjectAssociate } from '../hooks/use-project-associates.ts';

/** One page per club for the selected school year: its details and its activities. Edit forms open as sheets over it. */
export function AssociatePage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { projectAssociateId } = useParams();
  const { data: schoolYear } = useSelectedSchoolYear();
  const { data: associate, isLoading } = useProjectAssociate(
    projectAssociateId ? Number(projectAssociateId) : undefined,
  );
  const { mutate: deleteActivity } = useDeleteActivity();
  if (isLoading) return <Spinner SpinnerComponent={PropagateLoader} color={colors.blue500} />;
  if (associate === undefined) return null;

  const startYear = schoolYear?.startYear;
  const url = `/${startYear}/project-associates/${associate.id}`;
  const activities = (associate.activity ?? []).filter((activity) => activity.schoolYearId === (schoolYear?.id ?? 0));
  const active = associate.projectAssociateStatus === 'active';
  return (
    <PageFrame headerText={associate.clubName}>
      <ProfileHeading
        backTo={`/${startYear}/project-associates`}
        backLabel={t('Back to associates')}
        title={associate.clubName}
        status={<Pill tone={active ? 'success' : 'danger'}>{active ? t('Active') : t('Inactive')}</Pill>}
        onEdit={() => navigate(`${url}/edit`)}
      />
      <AssociateDetailsCard associate={associate} />
      <AssociateActivitiesCard
        activities={activities}
        canAdd={associate.projectAssociateStatus !== 'inactive'}
        onAdd={() => navigate(`${url}/activities/new`)}
        onEdit={(id) => navigate(`${url}/activities/${id}/edit`)}
        onDelete={(id) => deleteActivity(id)}
      />
      <AssociatePageFlyouts />
    </PageFrame>
  );
}
