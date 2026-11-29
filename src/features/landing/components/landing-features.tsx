import styled from '@emotion/styled';
import { useTranslation } from 'react-i18next';

import { colors, media, radius } from '../../../shared/ui/theme.ts';
import { features } from '../model/landing-content.ts';

const Section = styled.section`
  max-width: 1120px;
  margin: 0 auto;
  padding: 96px 24px 24px;
  ${media.tablet} {
    padding: 64px 16px 16px;
  }
`;
const Heading = styled.h2`
  margin: 0 0 40px;
  font-family: Axiforma;
  font-size: clamp(1.75rem, 4vw, 2.5rem);
  letter-spacing: -0.01em;
  color: ${colors.navy950};
  text-align: center;
`;
const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  ${media.tablet} {
    grid-template-columns: repeat(2, 1fr);
  }
  ${media.phone} {
    grid-template-columns: 1fr;
  }
`;
const Card = styled.article`
  padding: 28px;
  border: 1px solid ${colors.borderMuted};
  border-radius: ${radius.xl};
  background: ${colors.white};
  transition:
    transform 0.15s,
    box-shadow 0.15s;
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 16px 40px rgba(19, 82, 241, 0.12);
  }
  svg {
    padding: 10px;
    margin-bottom: 16px;
    border-radius: ${radius.lg};
    color: ${colors.blue600};
    background: ${colors.blue100};
  }
  h3 {
    margin: 0 0 8px;
    font-family: Axiforma;
    font-size: 1.15rem;
    color: ${colors.navy950};
  }
  p {
    margin: 0;
    line-height: 1.55;
    color: ${colors.textMuted};
  }
`;

export function LandingFeatures() {
  const { t } = useTranslation();
  return (
    <Section id="features">
      <Heading>{t('Everything a programme needs')}</Heading>
      <Grid>
        {features.map(({ icon: Icon, title, text }) => (
          <Card key={title}>
            <Icon size={48} aria-hidden />
            <h3>{t(title)}</h3>
            <p>{t(text)}</p>
          </Card>
        ))}
      </Grid>
    </Section>
  );
}
