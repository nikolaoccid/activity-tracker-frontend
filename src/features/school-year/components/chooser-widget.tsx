import styled from '@emotion/styled';
import { BsCalendar3 } from 'react-icons/bs';
import { Link } from 'react-router-dom';

import { SchoolYearResponse } from '../../../shared/api';
import { colors, fontSize, radius } from '../../../shared/ui/theme.ts';

const ColorScheme = [
  { backgroundColor: colors.pink100, color: colors.pink900 },
  { backgroundColor: colors.blue100, color: colors.navy700 },
  { backgroundColor: colors.sand100, color: colors.sand900 },
  { backgroundColor: colors.mint100, color: colors.mint900 },
];
const Container = styled(Link)<{ colorScheme: number }>`
  text-decoration: none;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 20px;
  width: 150px;
  height: 150px;
  border-radius: ${radius.xl};
  background-color: ${(props) => ColorScheme[props.colorScheme].backgroundColor};
  color: ${(props) => ColorScheme[props.colorScheme].color};

  &:hover {
    background-color: ${(props) => darkenColor(ColorScheme[props.colorScheme].backgroundColor, 15)};
  }

  font-family: Axiforma;
  font-weight: 500;
  font-size: ${fontSize.md};
`;
const Title = styled.span``;
function darkenColor(color: string, percent: number) {
  const num = parseInt(color.replace('#', ''), 16);
  const amt = Math.round(2.55 * percent);
  const R = (num >> 16) - amt;
  const G = ((num >> 8) & 0x00ff) - amt;
  const B = (num & 0x0000ff) - amt;
  return (
    '#' +
    (
      0x1000000 +
      (R < 255 ? (R < 1 ? 0 : R) : 255) * 0x10000 +
      (G < 255 ? (G < 1 ? 0 : G) : 255) * 0x100 +
      (B < 255 ? (B < 1 ? 0 : B) : 255)
    )
      .toString(16)
      .slice(1)
  );
}

export function ChooserWidget({ item, index }: { item: SchoolYearResponse; index: number }) {
  const colorSchemeIndex = index % 4;
  return (
    <Container colorScheme={colorSchemeIndex} to={`/${item.startYear}/dashboard`}>
      <BsCalendar3 size={28} color={ColorScheme[colorSchemeIndex].color} />
      <Title>
        {item.startYear} / {item.endYear}
      </Title>
    </Container>
  );
}
