import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { IoIosArrowDropdownCircle } from 'react-icons/io';

import { colors } from '../../../shared/ui/theme.ts';
import { useAuthenticatedUser } from '../../auth';
import { LandingSection } from '../components/landing-section.tsx';
import { landingSections } from '../model/landing-page-sections.ts';
import {
  ArrowButton,
  Center,
  CenterContent,
  CTALink,
  Heading,
  LandingPageContainer,
  Overlay,
  SubHeading,
} from './landing-page.styles.ts';
export function LandingPage() {
  const { t } = useTranslation();
  const { data: user } = useAuthenticatedUser();
  const firstSectionRef = useRef<HTMLDivElement>(null);

  const handleArrowClick = () => {
    if (firstSectionRef.current) {
      window.scrollTo({
        top: firstSectionRef.current.offsetTop,
        behavior: 'smooth',
      });
    }
  };

  return (
    <main>
      <LandingPageContainer>
        <Overlay>
          <Center>
            <Heading>
              {t('Platform')} {t('Activity Tracker')}
            </Heading>
            <SubHeading>{t("Efficiently track and manage your users' activities")}</SubHeading>
            <CenterContent>
              <CTALink to={user ? '/school-year' : '/login'}>{user ? t('Admin portal') : t('Try for free')}</CTALink>
            </CenterContent>
            <ArrowButton type="button" onClick={handleArrowClick} aria-label={t('Scroll down')}>
              <IoIosArrowDropdownCircle color={colors.white} size={50} aria-hidden />
            </ArrowButton>
          </Center>
        </Overlay>
      </LandingPageContainer>
      {landingSections.map((section, index) => (
        <LandingSection
          key={index}
          title={section.title}
          subtext={section.subtext}
          picture={section.picture}
          forwardRef={index == 0 ? firstSectionRef : undefined}
        />
      ))}
    </main>
  );
}
