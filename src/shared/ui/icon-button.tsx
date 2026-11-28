import styled from '@emotion/styled';
import { CSSProperties } from 'react';
import { IconType } from 'react-icons';

import { buttonReset } from './button-reset.ts';
import { colors, radius } from './theme.ts';
import { touchMinWidth, touchTarget } from './touch.ts';

const Button = styled.button`
  display: inline-flex;
  align-items: center;
  ${buttonReset}
  padding: 2px;
  border-radius: ${radius.sm};
  color: ${colors.navy800};
  -webkit-text-fill-color: ${colors.navy800};
  justify-content: center;
  ${touchMinWidth}
  ${touchTarget}
`;

interface IconButtonProps {
  icon: IconType;
  /** What the button does, e.g. "Edit"; read out by screen readers since the icon has no text. */
  label: string;
  onClick: () => void;
  size?: number;
  color?: string;
  style?: CSSProperties;
}

/** A keyboard-focusable button that shows only an icon. */
export function IconButton({ icon: Icon, label, onClick, size = 18, color = colors.navy800, style }: IconButtonProps) {
  return (
    <Button type="button" aria-label={label} title={label} onClick={onClick} style={style}>
      <Icon size={size} color={color} aria-hidden />
    </Button>
  );
}
