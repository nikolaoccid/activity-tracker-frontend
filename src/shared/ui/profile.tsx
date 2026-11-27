import styled from '@emotion/styled';
import { ReactNode } from 'react';

import { colors, fontSize } from './theme.ts';

/** Layout pieces shared by the user and associate profile flyouts. */
export const ProfileContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  font-family: Axiforma;
`;

export const ProfileHeader = styled.h2`
  //margin-bottom: 10px;
`;

export const Row = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
`;

export const HeaderContainer = styled.div`
  flex: 1;
  display: flex;
  flex-wrap: wrap; /* the status badge drops under a long name instead of squeezing it */
  justify-content: center;
  align-items: center;
  gap: 4px 10px;
  min-width: 0;
`;

const ProfileItem = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0 10px;
  margin: 5px 0;
`;

const Label = styled.span`
  font-weight: bold;
  font-size: ${fontSize.sm};
`;

/** An empty value shows an en dash, so a label is never left dangling. */
const Value = styled.span`
  font-weight: normal;
  font-size: ${fontSize.sm};
  min-width: 0;
  overflow-wrap: anywhere;
  &:empty::before {
    content: '–';
  }
`;

export const HeaderWithShadow = styled.div`
  display: flex;
  flex: 1;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 50px;
  background-color: ${colors.white};
  box-shadow: 0px 2px 5px -1px rgba(0, 0, 0, 0.2);
`;

export const CenterContainer = styled.div`
  display: flex;
  flex: 1;
  justify-content: center;
  align-items: center;
`;

export const RightContainer = styled.div`
  margin-left: auto;
  padding: 10px;
`;

/** Panel body; `current={false}` hides it (used for tabs). */
export const Section = styled.div<{ current?: boolean }>`
  display: ${(props) => (props.current === false ? 'none' : 'flex')};
  flex-direction: column;
  justify-content: flex-start;
  width: 100%;
  padding: 20px;
  min-height: 30vh;
`;

/** One "Label  value" line of a profile; an empty value shows a dash. */
export function DetailRow({ label, children }: { label: ReactNode; children?: ReactNode }) {
  return (
    <ProfileItem>
      <Label>{label}</Label>
      <Value>{children}</Value>
    </ProfileItem>
  );
}
