import styled from '@emotion/styled';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import { colors, media, radius } from '../../../shared/ui/theme.ts';
import { useAuthenticatedUser } from '../../auth';

const Band = styled.section`
  margin: 40px 24px 0;
  padding: 72px 24px;
  border-radius: 28px;
  text-align: center;
  color: ${colors.white};
  background: radial-gradient(60% 80% at 50% 0%, rgba(19, 82, 241, 0.6), transparent 70%), ${colors.navy950};
  ${media.tablet} {
    margin: 24px 16px 0;
    padding: 48px 20px;
  }
  h2 {
    margin: 0 0 12px;
    font-family: Axiforma;
    font-size: clamp(1.75rem, 4vw, 2.5rem);
  }
  p {
    margin: 0 0 28px;
    color: ${colors.blue200};
  }
  a {
    display: inline-block;
    padding: 14px 28px;
    border-radius: ${radius.xl};
    font-weight: 700;
    color: ${colors.navy950};
    background: ${colors.white};
  }
`;
const Footer = styled.footer`
  padding: 40px 24px 96px;
  text-align: center;
  font-size: 14px;
  color: ${colors.textMuted};
`;

export function LandingClosing() {
  const { t } = useTranslation();
  const { data: user } = useAuthenticatedUser();
  return (
    <>
      <Band>
        <h2>{t('See it with fictional data')}</h2>
        <p>{t('The demo opens in one click. The data resets every 45 minutes.')}</p>
        <Link to={user ? '/school-year' : '/login'}>{user ? t('Admin portal') : t('Open the demo')}</Link>
      </Band>
      <Footer>{t('Activity Tracker, built for a Croatian non-profit.')}</Footer>
    </>
  );
}
