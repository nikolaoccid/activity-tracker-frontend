import styled from '@emotion/styled';
import { CSSProperties } from 'react';
import { IconType } from 'react-icons';

import { touchTarget } from './touch.ts';

const Button = styled.button`
  display: inline-flex;
  align-items: center;
  padding: 2px;
  background: none;
  border: none;
  border-radius: 4px;
  color: inherit;
  cursor: pointer;
  min-width: 44px;
  justify-content: center;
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
export function IconButton({ icon: Icon, label, onClick, size = 18, color = '#00193f', style }: IconButtonProps) {
  return (
    <Button type="button" aria-label={label} title={label} onClick={onClick} style={style}>
      <Icon size={size} color={color} aria-hidden />
    </Button>
  );
}
