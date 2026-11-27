import styled from '@emotion/styled';
import { Link } from 'react-router-dom';

import { colors, fontSize, radius } from '../../../shared/ui/theme.ts';

export const Section = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 20px 20px 5px 20px;
`;
export const SectionTitle = styled.h2`
  margin: 0;
  font-weight: 400;
  font-size: ${fontSize.xs};
  color: ${colors.textOnDark};
`;
export const SectionItem = styled(Link)<{ active: boolean }>`
  color: inherit;
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 15px 15px 15px 10px;

  &:hover {
    border-radius: ${radius.lg};
    border-style: solid;
    border-width: 0px;
    background-color: ${colors.white};
    color: ${colors.textStrong};
  }
  ${({ active }) =>
    active &&
    `
    border-radius: ${radius.lg};
    border-style: solid;
    border-width: 0px;
    background-color: ${colors.white};
    color: ${colors.textStrong};
    font-weight: 500;
  `}
`;
export const SectionItemText = styled.span`
  font-size: ${fontSize.sm};
`;
