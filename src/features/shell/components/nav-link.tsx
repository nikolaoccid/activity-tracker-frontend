import styled from '@emotion/styled';
import { Link } from 'react-router-dom';

import { colors } from '../../../shared/ui/theme.ts';

export const DashboardNavLink = styled(Link)`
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
