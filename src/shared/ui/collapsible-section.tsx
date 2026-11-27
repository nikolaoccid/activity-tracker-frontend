import styled from '@emotion/styled';
import { ReactNode, useState } from 'react';
import { IoIosArrowDown } from 'react-icons/io';

import { buttonReset } from './button-reset.ts';
import { colors } from './theme.ts';

const Title = styled.button`
  ${buttonReset}
  min-height: 44px;
  color: ${colors.textBody};
  -webkit-text-fill-color: ${colors.textBody};
  text-align: left;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
`;

const Body = styled.div<{ open: boolean }>`
  display: ${(props) => (props.open ? 'flex' : 'none')};
  flex-direction: column;
  gap: 15px;
`;

/** A heading that folds its content (long forms on phones). Open by default; reports its state with aria-expanded. */
export function CollapsibleSection({ title, children }: { title: string; children: ReactNode }) {
  const [open, setOpen] = useState(true);
  return (
    <>
      <Title type="button" aria-expanded={open} onClick={() => setOpen(!open)}>
        <h2>{title}</h2>
        <IoIosArrowDown />
      </Title>
      <Body open={open}>{children}</Body>
    </>
  );
}
