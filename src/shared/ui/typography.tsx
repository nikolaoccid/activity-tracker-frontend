import styled from '@emotion/styled';

import { colors, fontSize } from './theme.ts';

/** Title of a panel or flyout. */
export const PanelTitle = styled.span`
  font-family: Axiforma;
  font-weight: bold;
  font-size: clamp(${fontSize.md}, 5vw, ${fontSize.xl});
  overflow-wrap: anywhere;
  text-wrap: balance;
`;

/** Secondary line under a panel title. */
export const PanelSubtitle = styled.span`
  font-style: normal;
  font-size: ${fontSize.xs};
  color: ${colors.textMuted};
`;
