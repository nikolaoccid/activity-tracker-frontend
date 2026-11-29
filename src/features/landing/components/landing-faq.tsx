import styled from '@emotion/styled';
import { useTranslation } from 'react-i18next';

import { colors, media, radius } from '../../../shared/ui/theme.ts';
import { faq } from '../model/landing-content.ts';

const Section = styled.section`
  max-width: 800px;
  margin: 0 auto;
  padding: 72px 24px 24px;
  ${media.tablet} {
    padding: 48px 16px 16px;
  }
  h2 {
    margin: 0 0 32px;
    font-family: Axiforma;
    font-size: clamp(1.75rem, 4vw, 2.5rem);
    text-align: center;
    color: ${colors.navy950};
  }
`;
const Item = styled.details`
  margin-bottom: 12px;
  border: 1px solid ${colors.borderMuted};
  border-radius: ${radius.xl};
  background: ${colors.white};
  summary {
    padding: 18px 22px;
    cursor: pointer;
    font-family: Axiforma;
    font-weight: bold;
    color: ${colors.navy950};
  }
  p {
    margin: 0;
    padding: 0 22px 20px;
    line-height: 1.6;
    color: ${colors.textMuted};
  }
`;

export function LandingFaq() {
  const { t } = useTranslation();
  return (
    <Section id="faq">
      <h2>{t('Frequently asked questions')}</h2>
      {faq.map(({ q, a }, index) => (
        <Item key={q} open={index === 0}>
          <summary>{t(q)}</summary>
          <p>{t(a)}</p>
        </Item>
      ))}
    </Section>
  );
}
