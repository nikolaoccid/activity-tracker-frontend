import styled from '@emotion/styled';
import { useTranslation } from 'react-i18next';

import { colors, fontSize } from './theme.ts';

const HeaderSubtext = styled.span`
  font-style: normal;
  font-size: ${fontSize.xs};
  color: ${colors.textMuted};
`;
const HeaderContainer = styled.div`
  display: flex;
  flex-direction: column;
`;

export const HeaderText = styled.span`
  font-family: Axiforma;
  font-weight: bold;
  font-size: clamp(14px, 1.2vw, 20px);
`;
interface HeaderProps {
  title: string;
  subtext?: string;
}
export function HeaderTextWithSubtext({ title, subtext = '' }: HeaderProps) {
  const { t } = useTranslation();
  return (
    <HeaderContainer>
      <HeaderText>{t(title)}</HeaderText>
      <HeaderSubtext>{t(subtext)}</HeaderSubtext>
    </HeaderContainer>
  );
}
