import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { ProjectUserResponse, StudentOnSchoolYearResponse } from '../../../shared/api';
import { Tabs } from '../../../shared/ui/tabs.tsx';
import { UserEnrollmentPanel } from './user-enrollment-panel.tsx';
import { ChildPanel, GuardianPanel } from './user-personal-panels.tsx';

type Tab = 'schoolyear' | 'child' | 'guardian';

interface UserDetailsTabsProps {
  user: ProjectUserResponse;
  /** `null` when the user is not enrolled in the selected school year. */
  enrollment: StudentOnSchoolYearResponse | null | undefined;
  onEnroll: () => void;
  onUnenroll: () => void;
}

/** The three tabs of the user profile: school-year enrollment, the child's details and the guardian's details. */
export function UserDetailsTabs({ user, enrollment, onEnroll, onUnenroll }: UserDetailsTabsProps) {
  const { t } = useTranslation();
  const [tab, setTab] = useState<Tab>('schoolyear');
  return (
    <>
      <Tabs
        current={tab}
        onChange={setTab}
        tabs={[
          { id: 'schoolyear', label: t('Data about the academic year') },
          { id: 'child', label: t("Child's details") },
          { id: 'guardian', label: t("Guardian's details") },
        ]}
      />
      <UserEnrollmentPanel
        visible={tab === 'schoolyear'}
        enrollment={enrollment}
        onEnroll={onEnroll}
        onUnenroll={onUnenroll}
      />
      <ChildPanel visible={tab === 'child'} user={user} />
      <GuardianPanel visible={tab === 'guardian'} user={user} />
    </>
  );
}
