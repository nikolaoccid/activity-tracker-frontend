import { useTranslation } from 'react-i18next';

import { Tabs } from '../../../shared/ui/tabs.tsx';
import { useSelectedSchoolYear } from '../../school-year';
import { navEnum } from '../model/dashboard-sections.ts';

export function DashboardNavigation({ nav, setNav }: { nav: string; setNav: (nav: string) => void }) {
  const { t } = useTranslation();
  const { data: schoolYear } = useSelectedSchoolYear();
  return (
    <Tabs
      align="start"
      current={nav}
      onChange={setNav}
      tabs={[
        { id: navEnum.overview, label: `${t('Overview')} ${schoolYear?.startYear}/${schoolYear?.endYear}` },
        { id: navEnum.users, label: t('Users statistics') },
        { id: navEnum.associates, label: t('Associates statistics') },
      ]}
    />
  );
}
