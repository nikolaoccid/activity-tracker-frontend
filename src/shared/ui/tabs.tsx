import styled from '@emotion/styled';

import { buttonReset } from './button-reset.ts';

const TabRow = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  flex-wrap: wrap;
  justify-content: center;
  gap: 4px 20px;
  font-family: Axiforma;
  font-size: 12px;
  font-weight: normal;
  padding: 5px 0;
`;

const Tab = styled.button<{ current: boolean }>`
  ${buttonReset}
  min-height: 44px;
  padding: 0 4px;
  color: #252424;
  -webkit-text-fill-color: #252424;
  background: transparent;
  font-weight: ${(props) => (props.current ? 'bold' : 'normal')};
  border-bottom: 3px solid ${(props) => (props.current ? '#1565c0' : 'transparent')};
  @media (hover: hover) {
    &:hover {
      border-bottom-color: #9bb8e0;
      color: #252424;
    }
  }
`;

interface TabsProps<Id extends string> {
  tabs: { id: Id; label: string }[];
  current: Id;
  onChange: (id: Id) => void;
}

/** A row of toggle buttons that switches between panels; every label stays visible (wraps on narrow screens). */
export function Tabs<Id extends string>({ tabs, current, onChange }: TabsProps<Id>) {
  return (
    <TabRow>
      {tabs.map(({ id, label }) => (
        <Tab key={id} type="button" current={current === id} aria-pressed={current === id} onClick={() => onChange(id)}>
          {label}
        </Tab>
      ))}
    </TabRow>
  );
}
