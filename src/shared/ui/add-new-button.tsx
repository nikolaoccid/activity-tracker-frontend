import styled from '@emotion/styled';
import { IconType } from 'react-icons';
import { IoPersonAdd } from 'react-icons/io5';

import { colors, fontSize, radius, space } from './theme.ts';
import { touchTarget } from './touch.ts';

const Button = styled.button<{ maxWidth: string }>`
  font-family: Axiforma;
  font-weight: 500;
  font-size: ${fontSize.sm};
  background: linear-gradient(135deg, ${colors.blue600}, ${colors.blue700});
  color: ${colors.white};
  border-radius: ${radius.md};

  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  gap: ${space.md};
  padding: 10px 15px;
  max-width: ${(props) => props.maxWidth};

  &:disabled {
    background: ${colors.gray200};
    color: ${colors.white};
  }
  ${touchTarget}
`;
export function AddNewButton({
  text,
  onClick,
  disabled = false,
  maxWidth = '380px',
  Icon = IoPersonAdd,
}: {
  text: string;
  onClick: () => void;
  disabled?: boolean;
  maxWidth?: string;
  Icon?: IconType;
}) {
  return (
    <Button onClick={() => onClick()} disabled={disabled} maxWidth={maxWidth}>
      {text} <Icon />
    </Button>
  );
}
