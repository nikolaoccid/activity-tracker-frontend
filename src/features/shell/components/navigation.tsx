import styled from '@emotion/styled';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { IconType } from 'react-icons';
import { FaCalendarAlt, FaExchangeAlt } from 'react-icons/fa';
import { FaUsers } from 'react-icons/fa6';
import { HiSquares2X2 } from 'react-icons/hi2';
import { IoMdHome, IoMdSettings } from 'react-icons/io';
import { IoLogOut } from 'react-icons/io5';
import { MdClose, MdMenu, MdOutlineSportsSoccer } from 'react-icons/md';
import { Link, useLocation, useParams } from 'react-router-dom';

import { buttonReset } from '../../../shared/ui/button-reset.ts';
import { useSelectedSchoolYear } from '../../school-year';
import { MOBILE_BAR_HEIGHT } from './layout.tsx';

interface MenuItem {
  name: string;
  icon: IconType;
  /** Matched against the current path to highlight the item. */
  match: string;
  href: string;
}
interface MenuSection {
  title?: string;
  items: MenuItem[];
}

/** On phones this is the dark top bar: it sticks to the top, the menu opens as a panel under it. */
const NavigationContainer = styled.nav`
  display: flex;
  flex-direction: column;
  padding: 20px 20px 0px;

  border-top-left-radius: 15px;
  border-bottom-left-radius: 15px;

  background-color: #041643;
  color: #afafaf;

  font-family: Axiforma;
  line-height: 1.5;
  font-weight: 400;

  @media (max-width: 600px) {
    position: sticky;
    top: 0;
    z-index: 50;
    padding: env(safe-area-inset-top) 8px 0;
    border-radius: 0 0 15px 15px;
  }
`;
const SectionContainer = styled.div<{ isOpen: boolean }>`
  @media (max-width: 600px) {
    display: ${(props) => (props.isOpen ? 'flex' : 'none')};
    flex-direction: column;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    max-height: calc(100vh - ${MOBILE_BAR_HEIGHT}px - env(safe-area-inset-top));
    max-height: calc(100dvh - ${MOBILE_BAR_HEIGHT}px - env(safe-area-inset-top));
    overflow-y: auto;
    padding-bottom: 12px;
    background-color: #041643;
    border-radius: 0 0 15px 15px;
    box-shadow: 0 8px 12px rgba(0, 0, 0, 0.3);
  }
`;
const MenuButton = styled.button`
  ${buttonReset}
  display: none;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  color: #ffffff;
  -webkit-text-fill-color: #ffffff;
  @media (max-width: 600px) {
    display: flex;
  }
`;
const Section = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 20px 20px 5px 20px;
`;
const SectionTitle = styled.h2`
  margin: 0;
  font-weight: 400;
  font-size: 12px;
  color: #afafaf;
`;
const SectionItem = styled(Link)<{ active: boolean }>`
  color: inherit;
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 15px 15px 15px 10px;

  &:hover {
    border-radius: 10px;
    border-style: solid;
    border-width: 0px;
    background-color: #ffffff;
    color: #252424;
  }
  ${({ active }) =>
    active &&
    `
    border-radius: 10px;
    border-style: solid;
    border-width: 0px;
    background-color: #ffffff;
    color: #252424;
    font-weight: 500;
  `}
`;
const SectionItemText = styled.span`
  font-size: 14px;
`;
const LogoSection = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 20px;
  @media (max-width: 600px) {
    /* menu button | centered logo | spacer of the same width keeps the logo in the middle */
    display: grid;
    grid-template-columns: 44px 1fr 44px;
    height: ${MOBILE_BAR_HEIGHT}px;
    padding-bottom: 0;
    text-align: center;
  }
`;
const Logo = styled(Link)`
  text-decoration: none;
  font-family: 'Mr Dafoe', cursive;
  line-height: 1.5;
  font-weight: 400;
  font-style: normal;
  font-size: 1.5em;
  transform: rotate(-4deg);
  color: #ffffff;
  @media (max-width: 600px) {
    justify-self: center;
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    font-size: 1.4em;
  }
`;

/** The item whose `match` appears last in the path wins, so `/2026/school-years` selects "Academic years". */
function activeItem(sections: MenuSection[], pathname: string): string | undefined {
  const matches = sections.flatMap((section) => section.items).filter((item) => pathname.includes(item.match));
  return matches[matches.length - 1]?.match;
}

export function Navigation() {
  const { t } = useTranslation();
  const [isOpen, setOpen] = useState(false);
  const container = useRef<HTMLElement>(null);
  const { data: schoolYear } = useSelectedSchoolYear();
  const { pathname } = useLocation();
  // Links use the URL's year so they work before the school year has loaded.
  const { startYear } = useParams();

  const sections: MenuSection[] = [
    {
      items: [
        { name: t('Change the academic year'), icon: FaExchangeAlt, match: 'changeSchoolYear', href: '/school-year' },
      ],
    },
    {
      title: `${schoolYear?.startYear} / ${schoolYear?.endYear}`,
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
        { name: t('Settings'), icon: IoMdSettings, match: 'settings', href: `/${startYear}/settings` },
      ],
    },
    { items: [{ name: t('Logout'), icon: IoLogOut, match: 'logout', href: '/logout' }] },
  ];
  const current = activeItem(sections, pathname);

  // The phone menu closes on navigation, on Escape and on a tap outside the bar.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!isOpen) return;
    const close = (event: Event) => {
      if (
        event instanceof KeyboardEvent ? event.key === 'Escape' : !container.current?.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', close);
    return () => {
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('keydown', close);
    };
  }, [isOpen]);

  return (
    <NavigationContainer aria-label={t('Main navigation')} ref={container}>
      <LogoSection>
        <MenuButton
          type="button"
          aria-label={t('Menu')}
          aria-expanded={isOpen}
          aria-controls="main-menu"
          onClick={() => setOpen(!isOpen)}
        >
          {isOpen ? <MdClose size={28} aria-hidden /> : <MdMenu size={28} aria-hidden />}
        </MenuButton>
        <Logo to={startYear ? `/${startYear}/dashboard` : '/school-year'}>{t('Activity Tracker')}</Logo>
        <span aria-hidden />
      </LogoSection>

      <SectionContainer id="main-menu" isOpen={isOpen}>
        {sections.map((section) => (
          <Section key={section.title ?? section.items[0].match}>
            {section.title && <SectionTitle>{section.title}</SectionTitle>}
            {section.items.map(({ name, icon: Icon, match, href }) => (
              <SectionItem
                key={match}
                to={href}
                active={current === match}
                aria-current={current === match ? 'page' : undefined}
              >
                <Icon aria-hidden />
                <SectionItemText> {name}</SectionItemText>
              </SectionItem>
            ))}
          </Section>
        ))}
      </SectionContainer>
    </NavigationContainer>
  );
}
