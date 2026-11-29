import styled from '@emotion/styled';
import { ReactNode, useState } from 'react';
import { IoIosArrowDown } from 'react-icons/io';

import { buttonReset } from './button-reset.ts';
import { colors, radius, shadow } from './theme.ts';

const Card = styled.section`
  overflow: hidden;
  border: 1px solid ${colors.borderSoft};
  border-radius: ${radius.lg};
  background-color: ${colors.white};
  box-shadow: ${shadow.sm};
`;

const Title = styled.button<{ open: boolean }>`
  ${buttonReset}
  box-sizing: border-box;
  width: 100%;
  min-height: 52px;
  padding: 0 16px;
  color: ${colors.navy950};
  -webkit-text-fill-color: ${colors.navy950};
  text-align: left;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  h2 {
    font-family: Axiforma;
    font-size: 17px;
    font-weight: 600;
    line-height: 1.3;
  }
  svg {
    flex: none;
    color: ${colors.textSlate};
    transform: rotate(${(props) => (props.open ? '180deg' : '0deg')});
    transition: transform 0.2s;
  }
`;

const Body = styled.div<{ open: boolean }>`
  display: ${(props) => (props.open ? 'flex' : 'none')};
  flex-direction: column;
  gap: 16px;
  padding: 16px;
  border-top: 1px solid ${colors.border};
`;

/** A grouped card that folds its content (long forms on phones). Open by default; reports its state with aria-expanded. */
export function CollapsibleSection({ title, children }: { title: string; children: ReactNode }) {
  const [open, setOpen] = useState(true);
  return (
    <Card>
      <Title type="button" open={open} aria-expanded={open} onClick={() => setOpen(!open)}>
        <h2>{title}</h2>
        <IoIosArrowDown aria-hidden />
      </Title>
      <Body open={open}>{children}</Body>
    </Card>
  );
}
