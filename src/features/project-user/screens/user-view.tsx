import styled from '@emotion/styled';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { MdEdit } from 'react-icons/md';
import { useNavigate } from 'react-router-dom';
import { PuffLoader } from 'react-spinners';

import { AddNewButton } from '../../../shared/ui/add-new-button.tsx';
import { Button } from '../../../shared/ui/common-styles.ts';
import { IconButton } from '../../../shared/ui/icon-button.tsx';
import { Spinner } from '../../../shared/ui/spinner.tsx';
import { Status } from '../../../shared/ui/status.tsx';
import { PanelTitle } from '../../../shared/ui/typography.tsx';
import { croatianDateFormat } from '../../../shared/utils/croatian-date-format.ts';
import { UserActivityTable } from '../components/user-activity-table.tsx';
import { useActivityEnrollments } from '../hooks/use-activity-enrollments.ts';
import { useUnenrollUser } from '../hooks/use-enrollment.ts';
import { useUserEnrollment } from '../hooks/use-user-enrollment.ts';

export const ProfileContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  font-family: Axiforma;
`;

const Navigation = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 20px;
  font-family: Axiforma;
  font-size: 12px;
  font-weight: normal;
  padding: 5px 0;
`;
export const Section = styled.div<{ current: boolean }>`
  display: ${(props) => (props.current ? 'flex' : 'none')};
  flex-direction: column;
  justify-content: flex-start;
  width: 100%;
  padding: 20px;
  height: 30vh;
`;
const NavigationItem = styled.span<{ current: boolean }>`
  text-decoration: ${(props) => (props.current ? 'underline' : 'none')};
  &:hover {
    text-decoration: underline;
    cursor: pointer;
  }
`;

const ProfileHeader = styled.h2`
  //margin-bottom: 10px;
`;
export const Row = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
`;

export const HeaderContainer = styled.div`
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
`;

export const ProfileItem = styled.div`
  display: flex;
  align-items: center;
  margin: 5px 0;
`;

export const Label = styled.span`
  font-weight: bold;
  margin-right: 10px;
  font-size: 14px;
`;

export const Value = styled.span`
  font-weight: normal;
  font-size: 14px;
`;
const ButtonContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding-top: 15px;
`;

export const TdWithGap = styled.td`
  display: flex;
  justify-content: center;
  gap: 20px;
`;
export const HeaderWithShadow = styled.div`
  display: flex;
  flex: 1;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 50px;
  background-color: white;
  box-shadow: 0px 2px 5px -1px rgba(0, 0, 0, 0.2);
`;
export const CenterContainer = styled.div`
  display: flex;
  flex: 1;
  justify-content: center;
  align-items: center;
`;
export const RightContainer = styled.div`
  margin-left: auto;
  padding: 10px;
`;

const UserView = ({ onClose }: { onClose?: () => void }) => {
  const { t } = useTranslation();
  // The API stores the enrollment basis as an enum value (zmn, preporuka, udomiteljstvo); show the translated label.
  const protectionTypeLabel = (value: string) =>
    (
      ({
        zmn: t('Direct enrollment'),
        preporuka: t('Recommendation'),
        udomiteljstvo: t('Foster parents'),
      }) as Record<string, string>
    )[value] ?? value;
  const navigate = useNavigate();
  const { schoolYear, user: projectUser, enrollment: studentOnSchoolYear, isLoading } = useUserEnrollment();
  const { mutate: unenroll, isLoading: isUnenrolling } = useUnenrollUser();
  const { data: studentOnActivities } = useActivityEnrollments(studentOnSchoolYear?.id);
  const [menuState, setMenuState] = useState('schoolyear');

  const handleEnrollment = () => navigate(`/${schoolYear?.startYear}/users/${projectUser?.id}/enroll`);

  const handleUnenrollment = () => {
    if (studentOnSchoolYear?.status === 'active') unenroll(studentOnSchoolYear);
  };

  if (isLoading || isUnenrolling) {
    return <Spinner SpinnerComponent={PuffLoader} color={'#2196f3'} />;
  }
  return (
    projectUser !== undefined && (
      <ProfileContainer>
        <Row>
          <HeaderContainer>
            <ProfileHeader>
              {projectUser.childName} {projectUser.childSurname}
            </ProfileHeader>
            <Status status={(studentOnSchoolYear && studentOnSchoolYear.status) ?? 'inactive'}></Status>
          </HeaderContainer>
          <IconButton
            icon={MdEdit}
            label={t('Edit')}
            onClick={() => {
              navigate(`/${schoolYear ? schoolYear.startYear : 0}/users/${projectUser?.id}/edit`);
              onClose?.();
            }}
            style={{ marginRight: '25px' }}
          />
        </Row>

        <Navigation>
          <NavigationItem onClick={() => setMenuState('schoolyear')} current={menuState === 'schoolyear'}>
            {t('Data about the academic year')}
          </NavigationItem>
          <NavigationItem onClick={() => setMenuState('child')} current={menuState === 'child'}>
            {t("Child's details")}
          </NavigationItem>
          <NavigationItem onClick={() => setMenuState('guardian')} current={menuState === 'guardian'}>
            {t("Guardian's details")}
          </NavigationItem>
        </Navigation>

        <Section current={menuState === 'schoolyear'}>
          <ProfileItem>
            <Label>{t('Enrollment basis')}</Label>
            <Value>
              {studentOnSchoolYear && studentOnSchoolYear.status === 'active'
                ? (studentOnSchoolYear.sourceSystem.toUpperCase() === 'OBITELJSKICENTAR'
                    ? t('Family center')
                    : t('Social welfare')) +
                  ', ' +
                  protectionTypeLabel(studentOnSchoolYear.protectionType)
                : t('Not enrolled')}
            </Value>
          </ProfileItem>
          <ProfileItem>
            <Label>{t('Enrollment date')}</Label>
            <Value>
              {studentOnSchoolYear && studentOnSchoolYear.status === 'active'
                ? croatianDateFormat(studentOnSchoolYear.dateOfEnrollment)
                : t('Not enrolled')}
            </Value>
          </ProfileItem>
          <ButtonContainer>
            {studentOnSchoolYear === null || studentOnSchoolYear?.status === 'inactive' ? (
              <Button backgroundColor="#5cb85c" onClick={handleEnrollment}>
                {t('Enroll on the academic year')}
              </Button>
            ) : (
              <Button backgroundColor="#d9534f" onClick={handleUnenrollment}>
                {t('Withdraw enrollment on the academic year')}
              </Button>
            )}
          </ButtonContainer>
        </Section>
        <Section current={menuState === 'child'}>
          <ProfileItem>
            <Label>{t('Date of birth')}</Label>
            <Value>{croatianDateFormat(projectUser.dateOfBirth)}</Value>
          </ProfileItem>
          <ProfileItem>
            <Label>{t('Gender')}</Label>
            <Value>{projectUser.gender === 'male' ? t('Male') : t('Female')}</Value>
          </ProfileItem>
          <ProfileItem>
            <Label>{t("Child's personal identification number (PIN)")}</Label>
            <Value>{projectUser.oib}</Value>
          </ProfileItem>
          <ProfileItem>
            <Label>{t('Address')}</Label>
            <Value>
              {projectUser.address}, {projectUser.city}
            </Value>
          </ProfileItem>
          <ProfileItem>
            <Label>{t('School')}</Label>
            <Value>{projectUser.school}</Value>
          </ProfileItem>
        </Section>
        <Section current={menuState === 'guardian'}>
          <ProfileItem>
            <Label>{t('Guardian')}</Label>
            <Value>
              {projectUser.guardianName} {projectUser.guardianSurname}
            </Value>
          </ProfileItem>
          <ProfileItem>
            <Label>{t('Phone number')}</Label>
            <Value>{projectUser.mobilePhone}</Value>
          </ProfileItem>
          <ProfileItem>
            <Label>{t('Email')}</Label>
            <Value>{projectUser.email}</Value>
          </ProfileItem>
        </Section>

        <HeaderWithShadow>
          <HeaderContainer>
            <CenterContainer>
              <PanelTitle>{t('Activities')}</PanelTitle>
            </CenterContainer>

            <RightContainer>
              <AddNewButton
                text={t('Add')}
                onClick={() => navigate(`/${schoolYear?.startYear}/users/${projectUser?.id}/activities/new`)}
                disabled={studentOnSchoolYear?.status === 'inactive'}
              />
            </RightContainer>
          </HeaderContainer>
        </HeaderWithShadow>

        <UserActivityTable activities={studentOnActivities} />
      </ProfileContainer>
    )
  );
};

export default UserView;
