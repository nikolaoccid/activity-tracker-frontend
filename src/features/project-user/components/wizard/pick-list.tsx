import styled from '@emotion/styled';

import { colors } from '../../../../shared/ui/theme.ts';

/** Rows with a checkbox, a two-line name and something on the right; shared by every "tick the ones you want" list. */
export const PickList = styled.ul`
  margin: 0;
  padding: 0;
  list-style: none;
`;

export const PickRow = styled.li<{ checked: boolean }>`
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 4px 14px;
  padding: 14px 20px;
  border-bottom: 1px solid ${colors.border};
  background-color: ${({ checked }) => (checked ? colors.blue50 : 'transparent')};
  &:last-of-type {
    border-bottom: 0;
  }
`;

export const PickCheck = styled.input`
  width: 22px;
  height: 22px;
  min-height: 0;
  padding: 0;
  accent-color: ${colors.blue600};
`;

export const PickName = styled.label`
  display: flex;
  flex-direction: column;
  gap: 2px;
  cursor: pointer;
  font-size: 16px;
  color: ${colors.navy950};
  small {
    font-size: 13px !important;
    color: ${colors.textSlate};
  }
`;
