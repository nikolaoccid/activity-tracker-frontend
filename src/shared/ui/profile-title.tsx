import { ReactNode } from 'react';

import { EditButton } from '../../shared/ui/row-actions.tsx';
import { HeaderContainer, Row } from './profile.tsx';
import { Status, StatusValue } from './status.tsx';

interface ProfileTitleProps {
  title: ReactNode;
  status: StatusValue;
  onEdit: () => void;
}

/** Top line of a profile sheet: name, status badge and the edit button. */
export function ProfileTitle({ title, status, onEdit }: ProfileTitleProps) {
  return (
    <Row>
      <HeaderContainer>
        {title}
        <Status status={status} />
      </HeaderContainer>
      <EditButton onClick={onEdit} style={{ marginRight: '25px' }} />
    </Row>
  );
}
