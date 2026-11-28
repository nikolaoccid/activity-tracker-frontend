import { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { MdClose } from 'react-icons/md';

import { Backdrop, Body, CloseButton, Header, Panel } from './sheet.styles.ts';
import { useSheetBehavior } from './use-sheet-behavior.ts';

interface SheetProps {
  /** Id of the element that titles the dialog. */
  titleId: string;
  header: ReactNode;
  onClose: () => void;
  /** CSS width on wide screens; phones always get the full width. */
  width?: string;
  children: ReactNode;
}

/** Side panel on desktop, full-screen sheet on phones. Height follows the visible viewport (dvh), never the page. */
export function Sheet({ titleId, header, onClose, width, children }: SheetProps) {
  const { t } = useTranslation();
  const { panel, onKeyDown } = useSheetBehavior(onClose);

  return (
    <Backdrop onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <Panel
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        width={width}
        onKeyDown={onKeyDown}
      >
        <Header>
          <CloseButton type="button" aria-label={t('Close')} onClick={onClose}>
            <MdClose size={22} aria-hidden />
          </CloseButton>
          {header}
        </Header>
        <Body data-sheet-body>{children}</Body>
      </Panel>
    </Backdrop>
  );
}
