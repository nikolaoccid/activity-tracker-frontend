import { keyframes } from '@emotion/react';
import styled from '@emotion/styled';
import { ReactNode, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { MdClose } from 'react-icons/md';

import { buttonReset } from './button-reset.ts';

const slideIn = keyframes`
  from { transform: translateX(40px); opacity: 0; }
  to { transform: none; opacity: 1; }
`;

const Backdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  background: rgba(37, 54, 64, 0.8);
`;

/** Side panel on desktop, full-screen sheet on phones. Height follows the visible viewport (dvh), never the page. */
const Panel = styled.div<{ width?: string }>`
  position: absolute;
  top: 0;
  right: 0;
  display: flex;
  flex-direction: column;
  width: ${({ width }) => width ?? '480px'};
  max-width: 100vw;
  height: 100vh;
  height: 100dvh;
  background: #fff;
  box-shadow: -2px 0 12px rgba(0, 0, 0, 0.25);
  animation: ${slideIn} 120ms ease-out;
  outline: none;
  @media (max-width: 600px) {
    width: 100vw;
  }
`;

const Header = styled.div`
  position: relative;
  flex: none;
  padding: 16px 56px;
  padding-top: max(16px, env(safe-area-inset-top));
  border-bottom: 3px solid #eaedef;
  text-align: center;
`;

const CloseButton = styled.button`
  position: absolute;
  top: max(8px, env(safe-area-inset-top));
  left: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  ${buttonReset}
  color: #252424;
  -webkit-text-fill-color: #252424;
  &:hover {
    background: #f1f1f1;
    color: #252424;
  }
`;

/** The only scrolling area: vertical only, so nothing inside can push the sheet sideways. */
const Body = styled.div`
  flex: 1;
  min-height: 0;
  min-width: 0;
  overflow-x: hidden;
  overflow-y: auto;
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;
  padding: 16px;
  padding-bottom: max(16px, env(safe-area-inset-bottom));
  & * {
    box-sizing: border-box;
  }
  & > * {
    max-width: 100%;
  }
`;

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])';

interface SheetProps {
  /** Id of the element that titles the dialog. */
  titleId: string;
  header: ReactNode;
  onClose: () => void;
  /** CSS width on wide screens; phones always get the full width. */
  width?: string;
  children: ReactNode;
}

export function Sheet({ titleId, header, onClose, width, children }: SheetProps) {
  const { t } = useTranslation();
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const scrollLock = document.body.style.overflow;
    document.body.style.overflow = 'hidden'; // the page behind must not scroll or show through
    panel.current?.focus();
    return () => {
      document.body.style.overflow = scrollLock;
      previouslyFocused?.focus?.();
    };
  }, []);

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Escape') return onClose();
    if (event.key !== 'Tab' || !panel.current) return;
    const items = [...panel.current.querySelectorAll<HTMLElement>(FOCUSABLE)];
    const [first, last] = [items[0], items[items.length - 1]];
    if (event.shiftKey && document.activeElement === first) event.preventDefault(), last?.focus();
    else if (!event.shiftKey && document.activeElement === last) event.preventDefault(), first?.focus();
  };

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
