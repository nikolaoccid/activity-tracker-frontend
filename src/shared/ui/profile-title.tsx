import { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { MdEdit } from 'react-icons/md';

import { IconButton } from './icon-button.tsx';
import { HeaderContainer, Row } from './profile.tsx';
import { Status, StatusValue } from './status.tsx';

interface ProfileTitleProps {
  title: ReactNode;
  status: StatusValue;
  onEdit: () => void;
}

/** Top line of a profile sheet: name, status badge and the edit button. */
export function ProfileTitle({ title, status, onEdit }: ProfileTitleProps) {
  const { t } = useTranslation();
  return (
    <Row>
      <HeaderContainer>
        {title}
        <Status status={status} />
      </HeaderContainer>
      <IconButton icon={MdEdit} label={t('Edit')} onClick={onEdit} style={{ marginRight: '25px' }} />
    </Row>
  );
}
