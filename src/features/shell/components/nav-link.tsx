import styled from '@emotion/styled';
import { Link } from 'react-router-dom';

import { colors } from '../../../shared/ui/theme.ts';
import { touchTarget } from '../../../shared/ui/touch.ts';

export const DashboardNavLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  ${touchTarget}
  color: ${colors.black};
  text-decoration: none;
  &:hover {
    text-decoration: underline;
  }
`;
export const Column = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
`;
