import styled from '@emotion/styled';
import { useTranslation } from 'react-i18next';

import { colors, media } from '../../../shared/ui/theme.ts';
import { showcase } from '../model/landing-content.ts';
import { BrowserFrame } from './browser-frame.tsx';

const Section = styled.section`
  max-width: 1120px;
  margin: 0 auto;
  padding: 0 24px;
  ${media.tablet} {
    padding: 0 16px;
  }
`;
const Row = styled.div`
  display: grid;
  grid-template-columns: 5fr 7fr;
  align-items: center;
  gap: 56px;
  padding: 72px 0;
  &:nth-of-type(even) {
    grid-template-columns: 7fr 5fr;
    > :first-of-type {
      order: 2;
    }
  }
  ${media.tablet} {
    grid-template-columns: 1fr;
    gap: 28px;
    padding: 40px 0;
    &:nth-of-type(even) {
      grid-template-columns: 1fr;
      > :first-of-type {
        order: 0;
      }
    }
  }
  h2 {
    margin: 0 0 12px;
    font-family: Axiforma;
    font-size: clamp(1.5rem, 3.2vw, 2.1rem);
    letter-spacing: -0.01em;
    color: ${colors.navy950};
  }
  p {
    margin: 0;
    font-size: 1.1rem;
    line-height: 1.6;
    color: ${colors.textMuted};
  }
`;

export function LandingShowcase() {
  const { t } = useTranslation();
  return (
    <Section>
      {showcase.map(({ title, text, picture }) => (
        <Row key={title}>
          <div>
            <h2>{t(title)}</h2>
            <p>{t(text)}</p>
          </div>
          <BrowserFrame src={picture} alt={t(title)} />
        </Row>
      ))}
    </Section>
  );
}
