import styled from '@emotion/styled';
import { useTranslation } from 'react-i18next';

import { colors, radius } from './theme.ts';

const Mark = styled.span<{ size: number }>`
  display: inline-flex;
  align-items: center;
  gap: ${({ size }) => size * 0.45}px;
  font-family: Axiforma;
  font-weight: bold;
  font-size: ${({ size }) => size}px;
  letter-spacing: -0.01em;
  color: ${colors.white};
  &::before {
    content: '';
    width: ${({ size }) => size * 1.2}px;
    height: ${({ size }) => size * 1.2}px;
    border-radius: ${radius.sm};
    background: linear-gradient(135deg, ${colors.blue500}, ${colors.violet400});
    box-shadow: 0 6px 18px rgba(19, 82, 241, 0.45);
  }
`;

/** Gradient tile plus the product name; the one place the brand is drawn. */
export function Wordmark({ size = 20 }: { size?: number }) {
  const { t } = useTranslation();
  return <Mark size={size}>{t('Activity Tracker')}</Mark>;
}
