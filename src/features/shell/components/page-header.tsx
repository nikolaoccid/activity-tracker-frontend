import styled from '@emotion/styled';

import { colors, media } from '../../../shared/ui/theme.ts';

export const UsersHeader = styled.div`
  display: flex;
  flex-direction: column;
  padding: 28px 28px 16px;
  gap: 20px;
  ${media.phone} {
    padding: 24px 16px 12px;
  }
`;

export const HeaderTitle = styled.span`
  font-family: Axiforma;
  font-weight: bold;
  font-size: 20px;
  letter-spacing: -0.01em;
  color: ${colors.navy950};
`;

export const Divider = styled.hr`
  box-sizing: border-box;
  width: 100%;
  border: 0;
  margin: 0;
`;

export const RowContainer = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;

  /* Stacked toolbar: every control (filter, search, actions) is one full-width row of the same height. */
  ${media.wide} {
    flex-direction: column;
    gap: 12px;
    && > * {
      box-sizing: border-box;
      width: 100%;
      max-width: none;
      min-height: 48px;
    }
  }
`;
