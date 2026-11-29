/** One "Label  value" line of a profile, shared by the child and the club page. */
import styled from '@emotion/styled';
import { ReactNode } from 'react';

import { fontSize } from './theme.ts';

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

/** One "Label  value" line of a profile; an empty value shows a dash. */
export function DetailRow({ label, children }: { label: ReactNode; children?: ReactNode }) {
  return (
    <ProfileItem>
      <Label>{label}</Label>
      <Value>{children}</Value>
    </ProfileItem>
  );
}
