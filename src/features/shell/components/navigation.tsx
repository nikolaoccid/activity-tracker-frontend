import { useTranslation } from 'react-i18next';
import { MdClose, MdMenu } from 'react-icons/md';
import { useLocation, useParams } from 'react-router-dom';

import { config } from '../../../shared/config.ts';
import { Wordmark } from '../../../shared/ui/wordmark.tsx';
import { useSelectedSchoolYear } from '../../school-year';
import { useCollapsibleMenu } from '../hooks/use-collapsible-menu.ts';
import { activeMenuItem, menuSections } from '../model/menu-sections.ts';
import { Logo, LogoSection, MenuButton, NavigationContainer, SectionContainer } from './menu-bar.styles.ts';
import { Section, SectionItem, SectionItemText, SectionTitle } from './menu-items.styles.ts';

export function Navigation() {
  const { t } = useTranslation();
  const { data: schoolYear } = useSelectedSchoolYear();
  const { pathname } = useLocation();
  const { startYear } = useParams();
  const { isOpen, toggle, container } = useCollapsibleMenu();

  const sections = menuSections({
    t,
    startYear,
    yearTitle: `${schoolYear?.startYear} / ${schoolYear?.endYear}`,
    languagePickerShown: !config.hideLanguagePicker,
  });
  const current = activeMenuItem(sections, pathname);

  return (
    <NavigationContainer aria-label={t('Main navigation')} ref={container}>
      <LogoSection>
        <MenuButton
          type="button"
          aria-label={t('Menu')}
          aria-expanded={isOpen}
          aria-controls="main-menu"
          onClick={toggle}
        >
          {isOpen ? <MdClose size={28} aria-hidden /> : <MdMenu size={28} aria-hidden />}
        </MenuButton>
        <Logo to={startYear ? `/${startYear}/dashboard` : '/school-year'}>
          <Wordmark size={18} />
        </Logo>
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
