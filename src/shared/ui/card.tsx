import styled from '@emotion/styled';

import { colors, radius, shadow } from './theme.ts';

/** White surface for one thing on a page: a form group, a list, a summary. */
export const Card = styled.section`
  box-sizing: border-box;
  width: 100%;
  border: 1px solid ${colors.borderSoft};
  border-radius: ${radius.lg};
  background-color: ${colors.white};
  box-shadow: ${shadow.sm};
`;

export const CardHeader = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 16px 20px;
  border-bottom: 1px solid ${colors.border};
  h2 {
    font-family: Axiforma;
    font-size: 17px;
    font-weight: 600;
    color: ${colors.navy950};
  }
`;

export const CardBody = styled.div`
  padding: 16px 20px;
`;
