import styled from '@emotion/styled';

import { colors, media } from '../../../shared/ui/theme.ts';

export const UsersHeader = styled.div`
  display: flex;
  flex-direction: column;
  padding: 25px 25px 10px;
  gap: 25px;
`;

export const HeaderTitle = styled.span`
  font-family: Axiforma;
  font-weight: bold;
  font-style: 20px;
`;

export const Divider = styled.hr`
  box-sizing: border-box;
  width: 100%;
  border: 1px solid ${colors.borderLight};
  margin: 0;
`;

export const RowContainer = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;

  ${media.wide} {
    flex-direction: column;
    gap: 20px;
  }
`;
