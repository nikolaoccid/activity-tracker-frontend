import styled from '@emotion/styled';
import { MdCheck } from 'react-icons/md';

import { colors, fontSize, media, radius } from './theme.ts';

const List = styled.ol`
  display: flex;
  margin: 0;
  padding: 0;
  list-style: none;
  font-family: Axiforma;
`;

const Item = styled.li<{ state: 'done' | 'current' | 'todo' }>`
  position: relative;
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  text-align: center;
  font-size: ${fontSize.xs};
  font-weight: ${({ state }) => (state === 'current' ? 600 : 500)};
  color: ${({ state }) => (state === 'todo' ? colors.textSlate : colors.navy950)};
  &:not(:last-of-type)::after {
    content: '';
    position: absolute;
    top: 15px;
    left: calc(50% + 22px);
    right: calc(-50% + 22px);
    height: 2px;
    border-radius: 2px;
    background-color: ${({ state }) => (state === 'done' ? colors.blue600 : colors.borderStrong)};
  }
  ${media.phone} {
    span:last-of-type {
      display: ${({ state }) => (state === 'current' ? 'inline' : 'none')};
    }
  }
`;

const Dot = styled.span<{ state: 'done' | 'current' | 'todo' }>`
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: ${radius.round};
  font-size: ${fontSize.sm};
  font-weight: 600;
  color: ${({ state }) => (state === 'todo' ? colors.textSlate : colors.white)};
  background-color: ${({ state }) =>
    state === 'done' ? colors.blue600 : state === 'current' ? colors.navy950 : colors.slateSoft};
  box-shadow: ${({ state }) => (state === 'current' ? `0 0 0 4px ${colors.blue100}` : 'none')};
`;

/** Numbered progress for a multi-step flow; completed steps get a check, phones show only the current label. */
export function Stepper({ steps, current }: { steps: string[]; current: number }) {
  return (
    <List aria-label={steps[current]}>
      {steps.map((label, index) => {
        const state = index < current ? 'done' : index === current ? 'current' : 'todo';
        return (
          <Item key={label} state={state} aria-current={state === 'current' ? 'step' : undefined}>
            <Dot state={state}>{state === 'done' ? <MdCheck aria-hidden /> : index + 1}</Dot>
            <span>{label}</span>
          </Item>
        );
      })}
    </List>
  );
}
