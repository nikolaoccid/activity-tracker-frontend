import styled from '@emotion/styled';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import { colors, media, radius } from '../../../shared/ui/theme.ts';
import { useAuthenticatedUser } from '../../auth';
import dashboard from '../assets/dashboard.png';
import { facts } from '../model/landing-content.ts';
import { BrowserFrame } from './browser-frame.tsx';

const Hero = styled.header`
  position: relative;
  overflow: hidden;
  padding: 120px 24px 80px;
  text-align: center;
  color: ${colors.white};
  background: radial-gradient(60% 50% at 20% 0%, rgba(19, 82, 241, 0.55), transparent 70%),
    radial-gradient(50% 45% at 85% 10%, rgba(139, 124, 246, 0.4), transparent 70%), ${colors.navy950};
  ${media.tablet} {
    padding: 96px 16px 56px;
  }
`;
const Pill = styled.p`
  display: inline-block;
  margin: 0 0 24px;
  padding: 6px 14px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 999px;
  font-size: 14px;
  color: ${colors.blue100};
  background: rgba(255, 255, 255, 0.06);
`;
const Title = styled.h1`
  max-width: 1040px;
  margin: 0 auto 20px;
  font-family: Axiforma;
  font-size: clamp(2.25rem, 6vw, 4.25rem);
  line-height: 1.05;
  letter-spacing: -0.02em;
  overflow-wrap: anywhere;
  span {
    background: linear-gradient(90deg, ${colors.blue500}, ${colors.violet400});
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }
`;
const Lead = styled.p`
  max-width: 620px;
  margin: 0 auto 32px;
  font-size: clamp(1.05rem, 2.4vw, 1.25rem);
  line-height: 1.5;
  color: ${colors.blue200};
`;
const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
`;
const Primary = styled(Link)`
  padding: 14px 28px;
  border-radius: ${radius.xl};
  font-weight: 700;
  color: ${colors.navy950};
  background: ${colors.white};
  transition: transform 0.15s;
  &:hover {
    transform: translateY(-2px);
  }
`;
const Secondary = styled.a`
  padding: 14px 28px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: ${radius.xl};
  font-weight: 700;
  color: ${colors.white};
`;
const Facts = styled.ul`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px 28px;
  margin: 28px 0 56px;
  padding: 0;
  list-style: none;
  font-size: 14px;
  color: ${colors.blue200};
  li::before {
    content: '✓ ';
    color: ${colors.teal300};
  }
`;
const Stage = styled.div`
  max-width: 1040px;
  margin: 0 auto;
`;

export function LandingHero() {
  const { t } = useTranslation();
  const { data: user } = useAuthenticatedUser();
  return (
    <Hero>
      <Pill>{t('Built for non-profits')}</Pill>
      <Title>
        {t('Know who attends what,')} <span>{t('every school year.')}</span>
      </Title>
      <Lead>{t("Efficiently track and manage your users' activities")}</Lead>
      <Actions>
        <Primary to={user ? '/school-year' : '/login'}>{user ? t('Admin portal') : t('Try for free')}</Primary>
        <Secondary href="#features">{t('See features')}</Secondary>
      </Actions>
      <Facts>
        {facts.map((fact) => (
          <li key={fact}>{t(fact)}</li>
        ))}
      </Facts>
      <Stage>
        <BrowserFrame src={dashboard} alt={t('Dashboard')} />
      </Stage>
    </Hero>
  );
}
