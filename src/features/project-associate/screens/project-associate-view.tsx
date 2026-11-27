import { useTranslation } from 'react-i18next';
import { useNavigate, useParams } from 'react-router-dom';
import { PropagateLoader } from 'react-spinners';

import { DetailRow, ProfileContainer, ProfileHeader, Section } from '../../../shared/ui/profile.tsx';
import { ProfileTitle } from '../../../shared/ui/profile-title.tsx';
import { SectionHeader } from '../../../shared/ui/section-header.tsx';
import { Spinner } from '../../../shared/ui/spinner.tsx';
import { colors } from '../../../shared/ui/theme.ts';
import { useSelectedSchoolYear } from '../../school-year';
import { ProjectAssociateActivityTable } from '../components/project-associate-activity-table.tsx';
import { useProjectAssociate } from '../hooks/use-project-associates.ts';

/** A club's profile: contact details and its activities in the selected school year. */
export function ProjectAssociateView() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { projectAssociateId } = useParams();
  const { data: schoolYear } = useSelectedSchoolYear();
  const { data: associate, isLoading } = useProjectAssociate(
    projectAssociateId ? Number(projectAssociateId) : undefined,
  );
  const associateUrl = `/${schoolYear?.startYear}/project-associates/${associate?.id}`;

  if (isLoading) return <Spinner SpinnerComponent={PropagateLoader} color={colors.blue500} />;
  if (associate === undefined) return null;
  const activities = associate.activity?.filter((activity) => activity.schoolYearId === (schoolYear?.id ?? 0));

  return (
    <ProfileContainer>
      <ProfileTitle
        title={<ProfileHeader>{associate.clubName}</ProfileHeader>}
        status={associate.projectAssociateStatus}
        onEdit={() => navigate(`/${schoolYear?.startYear ?? 0}/project-associates/${associate.id}/edit`)}
      />
      <Section>
        <DetailRow label={t('Category')}>{associate.category?.categoryName}</DetailRow>
        <DetailRow label={`${t('Email')}:`}>{associate.email}</DetailRow>
        <DetailRow label={t('Contact person')}>
          {associate.mobilePhone} - {associate.contactPerson}
        </DetailRow>
        <DetailRow label={t('Address')}>
          {associate.address}, {associate.city}
        </DetailRow>
      </Section>
      <SectionHeader
        title={t('Activities')}
        addLabel={t('Add')}
        onAdd={() => navigate(`${associateUrl}/activities/new`)}
        addDisabled={associate.projectAssociateStatus === 'inactive'}
      />
      <ProjectAssociateActivityTable activities={activities} />
    </ProfileContainer>
  );
}
