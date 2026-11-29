import styled from '@emotion/styled';
import { Link } from 'react-router-dom';

import { colors, fontSize, radius } from '../../../shared/ui/theme.ts';

export const Section = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 16px 0 4px;
`;

export const SectionTitle = styled.h2`
  margin: 0 0 6px 14px;
  font-weight: 500;
  font-size: ${fontSize.xs};
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${colors.blue200};
`;

export const SectionItem = styled(Link)<{ active: boolean }>`
  position: relative;
  color: ${colors.textOnDark};
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px;
  border-radius: ${radius.md};
  transition:
    background-color 0.15s,
    color 0.15s;
  svg {
    flex: none;
    font-size: 18px;
  }
  &:hover {
    background-color: rgba(255, 255, 255, 0.07);
    color: ${colors.white};
  }
  ${({ active }) =>
    active &&
    `
    background-color: rgba(255, 255, 255, 0.12);
    color: ${colors.white};
    font-weight: 500;
    &::before {
      content: '';
      position: absolute;
      left: 0;
      top: 10px;
      bottom: 10px;
      width: 3px;
      border-radius: 3px;
      background: linear-gradient(180deg, ${colors.blue500}, ${colors.violet400});
    }
    svg { color: ${colors.blue500}; }
  `}
`;

export const SectionItemText = styled.span`
  font-size: ${fontSize.sm};
`;
