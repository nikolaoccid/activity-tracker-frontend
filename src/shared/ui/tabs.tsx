import styled from '@emotion/styled';
import { MouseEvent } from 'react';

import { buttonReset } from './button-reset.ts';
import { colors, fontSize, radius, shadow } from './theme.ts';
import { touchTarget } from './touch.ts';

const Bar = styled.div<{ align: 'start' | 'center' }>`
  display: flex;
  justify-content: ${({ align }) => (align === 'center' ? 'center' : 'flex-start')};
  padding: 5px 0;
`;

/** Segmented control: a soft track with a raised thumb under the current tab; scrolls sideways when the labels do not fit. */
const Track = styled.div`
  display: inline-flex;
  gap: 2px;
  max-width: 100%;
  padding: 4px;
  overflow-x: auto;
  scroll-snap-type: x proximity;
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;
  border-radius: ${radius.lg};
  background-color: ${colors.slateSoft};
  font-family: Axiforma;
  font-size: ${fontSize.sm};
  &::-webkit-scrollbar {
    display: none;
  }
`;

const Tab = styled.button<{ current: boolean }>`
  ${buttonReset}
  flex: 0 0 auto;
  min-height: 40px;
  padding: 0 16px;
  scroll-snap-align: center;
  white-space: nowrap;
  border-radius: ${radius.md};
  font-weight: ${(props) => (props.current ? '600' : '500')};
  color: ${(props) => (props.current ? colors.navy950 : colors.textSlate)};
  -webkit-text-fill-color: ${(props) => (props.current ? colors.navy950 : colors.textSlate)};
  background-color: ${(props) => (props.current ? colors.white : 'transparent')};
  box-shadow: ${(props) => (props.current ? shadow.sm : 'none')};
  transition:
    background-color 0.15s,
    color 0.15s,
    box-shadow 0.15s;
  ${touchTarget}
  @media (hover: hover) {
    &:hover:not([aria-pressed='true']) {
      background-color: rgba(255, 255, 255, 0.6);
    }
  }
`;

interface TabsProps<Id extends string> {
  tabs: { id: Id; label: string }[];
  current: Id;
  onChange: (id: Id) => void;
  /** Where the control sits in its row; panels in a sheet centre it, page-level tabs start at the left. */
  align?: 'start' | 'center';
}

/** A row of toggle buttons that switches between panels. Every label is a real button, reachable by keyboard. */
export function Tabs<Id extends string>({ tabs, current, onChange, align = 'center' }: TabsProps<Id>) {
  const select = (id: Id) => (event: MouseEvent<HTMLButtonElement>) => {
    onChange(id);
    event.currentTarget.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
  };
  return (
    <Bar align={align}>
      <Track>
        {tabs.map(({ id, label }) => (
          <Tab key={id} type="button" current={current === id} aria-pressed={current === id} onClick={select(id)}>
            {label}
          </Tab>
        ))}
      </Track>
    </Bar>
  );
}
