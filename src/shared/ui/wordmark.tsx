import styled from '@emotion/styled';
import { useTranslation } from 'react-i18next';
import { PiCalendarCheckBold } from 'react-icons/pi';

import { colors, radius } from './theme.ts';

const Tile = styled.span<{ size: number }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: ${({ size }) => size * 1.7}px;
  height: ${({ size }) => size * 1.7}px;
  border-radius: ${radius.md};
  color: ${colors.white};
  background: linear-gradient(135deg, ${colors.blue500}, ${colors.violet400});
  box-shadow: 0 6px 18px rgba(19, 82, 241, 0.45);
`;

const Mark = styled.span<{ size: number }>`
  display: inline-flex;
  align-items: center;
  gap: ${({ size }) => size * 0.5}px;
  font-family: Axiforma;
  font-weight: bold;
  font-size: ${({ size }) => size}px;
  letter-spacing: -0.01em;
  color: ${colors.white};
`;

/** Gradient tile plus the product name; the one place the brand is drawn. */
export function Wordmark({ size = 20 }: { size?: number }) {
  const { t } = useTranslation();
  return (
    <Mark size={size}>
      <Tile size={size}>
        <PiCalendarCheckBold size={size} aria-hidden />
      </Tile>
      {t('Activity Tracker')}
    </Mark>
  );
}
