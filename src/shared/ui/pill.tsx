import styled from '@emotion/styled';

import { colors, radius } from './theme.ts';

type Tone = 'success' | 'neutral' | 'danger';

const toneColors: Record<Tone, { bg: string; fg: string }> = {
  success: { bg: colors.successSoft, fg: colors.successText },
  neutral: { bg: colors.slateSoft, fg: colors.slateText },
  danger: { bg: colors.dangerSoft, fg: colors.dangerText },
};

/** Small rounded label with a dot, for a status in a list row. */
export const Pill = styled.span<{ tone: Tone }>`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  width: fit-content;
  padding: 2px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
  color: ${({ tone }) => toneColors[tone].fg};
  background-color: ${({ tone }) => toneColors[tone].bg};
  &::before {
    content: '';
    width: 6px;
    height: 6px;
    border-radius: ${radius.round};
    background-color: currentColor;
  }
`;
