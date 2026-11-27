import { ReactNode } from 'react';

import { AddNewButton } from './add-new-button.tsx';
import { CenterContainer, HeaderContainer, HeaderWithShadow, RightContainer } from './profile.tsx';
import { PanelTitle } from './typography.tsx';

interface SectionHeaderProps {
  title: ReactNode;
  addLabel: string;
  onAdd: () => void;
  /** E.g. an inactive owner cannot get new entries. */
  addDisabled?: boolean;
}

/** Title of a profile section with its "Add" button on the right (activities, requests). */
export function SectionHeader({ title, addLabel, onAdd, addDisabled }: SectionHeaderProps) {
  return (
    <HeaderWithShadow>
      <HeaderContainer>
        <CenterContainer>
          <PanelTitle>{title}</PanelTitle>
        </CenterContainer>
        <RightContainer>
          <AddNewButton text={addLabel} onClick={onAdd} disabled={addDisabled} />
        </RightContainer>
      </HeaderContainer>
    </HeaderWithShadow>
  );
}
