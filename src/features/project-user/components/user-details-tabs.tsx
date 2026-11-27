import styled from '@emotion/styled';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { ProjectUserResponse, StudentOnSchoolYearResponse } from '../../../shared/api';
import { buttonReset } from '../../../shared/ui/button-reset.ts';
import { Button } from '../../../shared/ui/common-styles.ts';
import { Label, ProfileItem, Section, Value } from '../../../shared/ui/profile.tsx';
import { croatianDateFormat } from '../../../shared/utils/croatian-date-format.ts';

const Navigation = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  flex-wrap: wrap;
  justify-content: center;
  gap: 4px 20px;
  font-family: Axiforma;
  font-size: 12px;
  font-weight: normal;
  padding: 5px 0;
`;
const NavigationItem = styled.button<{ current: boolean }>`
  ${buttonReset}
  min-height: 44px;
  padding: 0 4px;
  color: #252424;
  -webkit-text-fill-color: #252424;
  background: transparent;
  font-weight: ${(props) => (props.current ? 'bold' : 'normal')};
  border-bottom: 3px solid ${(props) => (props.current ? '#1565c0' : 'transparent')};
  @media (hover: hover) {
    &:hover {
      border-bottom-color: #9bb8e0;
      color: #252424;
    }
  }
`;

const ButtonContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding-top: 15px;
`;

interface UserDetailsTabsProps {
  user: ProjectUserResponse;
  /** `null` when the user is not enrolled in the selected school year. */
  enrollment: StudentOnSchoolYearResponse | null | undefined;
  onEnroll: () => void;
  onUnenroll: () => void;
}

/** The three tabs of the user profile: school-year enrollment, the child's details and the guardian's details. */
export function UserDetailsTabs({
  user: projectUser,
  enrollment: studentOnSchoolYear,
  onEnroll,
  onUnenroll,
}: UserDetailsTabsProps) {
  const { t } = useTranslation();
  const [menuState, setMenuState] = useState('schoolyear');
  // The API stores the enrollment basis as an enum value (zmn, preporuka, udomiteljstvo); show the translated label.
  const protectionTypeLabel = (value: string) =>
    (
      ({
        zmn: t('Direct enrollment'),
        preporuka: t('Recommendation'),
        udomiteljstvo: t('Foster parents'),
      }) as Record<string, string>
    )[value] ?? value;

  return (
    <>
      <Navigation>
        <NavigationItem
          type="button"
          onClick={() => setMenuState('schoolyear')}
          current={menuState === 'schoolyear'}
          aria-pressed={menuState === 'schoolyear'}
        >
          {t('Data about the academic year')}
        </NavigationItem>
        <NavigationItem
          type="button"
          onClick={() => setMenuState('child')}
          current={menuState === 'child'}
          aria-pressed={menuState === 'child'}
        >
          {t("Child's details")}
        </NavigationItem>
        <NavigationItem
          type="button"
          onClick={() => setMenuState('guardian')}
          current={menuState === 'guardian'}
          aria-pressed={menuState === 'guardian'}
        >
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
            <Button backgroundColor="#2e7d32" onClick={onEnroll}>
              {t('Enroll on the academic year')}
            </Button>
          ) : (
            <Button backgroundColor="#c62828" onClick={onUnenroll}>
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
    </>
  );
}
