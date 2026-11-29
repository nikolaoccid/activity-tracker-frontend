import { TFunction } from 'i18next';
import { IconType } from 'react-icons';
import { FaCalendarAlt, FaExchangeAlt } from 'react-icons/fa';
import { FaUsers } from 'react-icons/fa6';
import { HiSquares2X2 } from 'react-icons/hi2';
import { IoMdHome, IoMdSettings } from 'react-icons/io';
import { IoLogOut } from 'react-icons/io5';
import { MdOutlineSportsSoccer } from 'react-icons/md';

interface MenuItem {
  name: string;
  icon: IconType;
  /** Matched against the current path to highlight the item. */
  match: string;
  href: string;
}

export interface MenuSection {
  title?: string;
  items: MenuItem[];
}

interface MenuContext {
  t: TFunction;
  /** From the URL, so links work before the school year has loaded. */
  startYear: string | undefined;
  /** "2025 / 2026", shown as the title of the year's section. */
  yearTitle: string;
  /** The floating EN/HR switch is on. Settings only holds the language choice, so it appears only without the switch. */
  languagePickerShown: boolean;
}

/** The side menu: where each entry goes and which URL part marks it as the current page. */
export function menuSections({ t, startYear, yearTitle, languagePickerShown }: MenuContext): MenuSection[] {
  return [
    {
      items: [
        { name: t('Change the academic year'), icon: FaExchangeAlt, match: 'changeSchoolYear', href: '/school-year' },
      ],
    },
    {
      title: yearTitle,
      items: [
        { name: t('Dashboard'), icon: IoMdHome, match: 'dashboard', href: `/${startYear}/dashboard` },
        { name: t('Users'), icon: FaUsers, match: 'user', href: `/${startYear}/users` },
        {
          name: t('Associates'),
          icon: MdOutlineSportsSoccer,
          match: 'project-associate',
          href: `/${startYear}/project-associates`,
        },
      ],
    },
    {
      title: t('SETTINGS'),
      items: [
        { name: t('Categories'), icon: HiSquares2X2, match: 'categor', href: `/${startYear}/categories` },
        { name: t('Academic years'), icon: FaCalendarAlt, match: 'school-year', href: `/${startYear}/school-years` },
        ...(languagePickerShown
          ? []
          : [{ name: t('Settings'), icon: IoMdSettings, match: 'settings', href: `/${startYear}/settings` }]),
      ],
    },
    { items: [{ name: t('Log out'), icon: IoLogOut, match: 'logout', href: '/logout' }] },
  ];
}

/** The item whose `match` appears last in the path wins, so `/2026/school-years` selects "Academic years". */
export function activeMenuItem(sections: MenuSection[], pathname: string): string | undefined {
  const matches = sections.flatMap((section) => section.items).filter((item) => pathname.includes(item.match));
  return matches[matches.length - 1]?.match;
}
