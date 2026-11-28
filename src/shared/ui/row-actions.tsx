import { CSSProperties } from 'react';
import { useTranslation } from 'react-i18next';
import { MdDelete, MdEdit } from 'react-icons/md';

import { IconButton } from './icon-button.tsx';

interface RowActionProps {
  onClick: () => void;
  style?: CSSProperties;
}

/** The pencil in a list row or profile title. */
export function EditButton({ onClick, style }: RowActionProps) {
  const { t } = useTranslation();
  return <IconButton icon={MdEdit} label={t('Edit')} onClick={onClick} style={style} />;
}

/** The trash can in a list row. */
export function DeleteButton({ onClick, style }: RowActionProps) {
  const { t } = useTranslation();
  return <IconButton icon={MdDelete} label={t('Delete')} onClick={onClick} style={style} />;
}
