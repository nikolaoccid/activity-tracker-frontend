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
  min-height: 65px;
  padding: ${space.md} 25px;
  gap: ${space.md};
  box-shadow: 0 1px 5px -1px ${colors.gray};
  border-top-right-radius: 15px;
  font-family: Axiforma;
  ${media.phone} {
    /* sticks below the navigation bar; opaque so rows scroll under it */
    position: sticky;
    top: calc(${MOBILE_BAR_HEIGHT}px + env(safe-area-inset-top));
    z-index: 40;
    background: ${colors.white};
    min-height: 0;
    padding: 6px ${space.md};
    border-radius: 0;
  }
  @media (max-height: 500px) {
    position: static;
  }
`;
const HeaderText = styled.h1`
  margin: 0;
  font-weight: bold;
  font-size: ${fontSize.xl};
  ${media.phone} {
    font-size: ${fontSize.lg};
    line-height: 22px;
  }
`;
const HeaderSubtext = styled.span`
  font-style: normal;
  font-size: ${fontSize.xs};
  color: ${colors.textMuted};
  ${media.phone} {
    font-size: ${fontSize.xs};
    line-height: 14px;
  }
`;
const Column = styled.div`
  display: flex;
  flex-direction: column;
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
