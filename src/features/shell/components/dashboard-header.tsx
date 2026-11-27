import styled from '@emotion/styled';
import { useTranslation } from 'react-i18next';

import { colors, fontSize, media, space } from '../../../shared/ui/theme.ts';
import { UserBadge } from '../../auth';
import { useSelectedSchoolYear } from '../../school-year';
import { MOBILE_BAR_HEIGHT } from './layout.tsx';

const Container = styled.header`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap; /* at 280px the user badge drops under the title instead of squeezing it */
  flex-shrink: 0; /* the page column is a flex box: without this the header shrinks under its own text */
  min-height: 65px;
  padding: ${space.md} 25px;
  gap: ${space.md};
  box-shadow: 0 1px 5px -1px ${colors.gray};
  border-top-right-radius: 15px;
  font-family: Axiforma;
  ${media.compactNav} {
    /* sticks below the navigation bar; opaque so rows scroll under it */
    position: sticky;
    top: calc(${MOBILE_BAR_HEIGHT}px + env(safe-area-inset-top));
    z-index: 40;
    background: ${colors.white};
    min-height: 76px;
    box-sizing: border-box;
    padding: 14px ${space.lg};
    border-radius: 0;
  }
  @media (max-height: 500px) {
    position: static;
  }
`;
const HeaderText = styled.h1`
  margin: 0;
  font-weight: bold;
  font-size: clamp(${fontSize.lg}, 3vw, ${fontSize.xl});
  text-wrap: balance;
  overflow-wrap: anywhere;
  ${media.compactNav} {
    font-size: ${fontSize.md};
    line-height: 1.25;
  }
`;
const HeaderSubtext = styled.span`
  font-style: normal;
  font-size: ${fontSize.xs};
  color: ${colors.textMuted};
  ${media.compactNav} {
    font-size: ${fontSize.xs};
    line-height: 1.3;
    margin-top: 5px;
  }
`;
const Column = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1 1 180px;
  min-width: 0;
`;

export function DashboardHeader({ text, showSubtext = true }: { text: string; showSubtext?: boolean }) {
  const { t } = useTranslation();
  const { data: schoolYear } = useSelectedSchoolYear();
  return (
    <Container>
      <Column>
        <HeaderText>{text}</HeaderText>
        {showSubtext && (
          <HeaderSubtext>
            {t('Academic year')}: {schoolYear?.startYear} / {schoolYear?.endYear}
          </HeaderSubtext>
        )}
      </Column>
      <UserBadge />
    </Container>
  );
}
