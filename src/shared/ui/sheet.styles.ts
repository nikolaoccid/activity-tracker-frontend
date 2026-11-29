import { keyframes } from '@emotion/react';
import styled from '@emotion/styled';

import { buttonReset } from './button-reset.ts';
import { colors, media, space } from './theme.ts';

const slideIn = keyframes`
  from { transform: translateX(40px); opacity: 0; }
  to { transform: none; opacity: 1; }
`;

export const Backdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  background: rgba(5, 16, 51, 0.55);
  backdrop-filter: blur(3px);
`;

/** Side panel on desktop, full-screen sheet on phones. Height follows the visible viewport (dvh), never the page. */
export const Panel = styled.div<{ width?: string }>`
  position: absolute;
  top: 0;
  right: 0;
  display: flex;
  flex-direction: column;
  width: ${({ width }) => width ?? '480px'};
  max-width: 100vw;
  height: 100vh;
  height: 100dvh;
  background: ${colors.white};
  border-top-left-radius: 20px;
  border-bottom-left-radius: 20px;
  box-shadow: -12px 0 40px rgba(5, 16, 51, 0.25);
  animation: ${slideIn} 120ms ease-out;
  outline: none;
  ${media.phone} {
    width: 100vw;
  }
`;

export const Header = styled.div`
  position: relative;
  flex: none;
  padding: ${space.lg} 56px;
  padding-top: max(${space.lg}, env(safe-area-inset-top));
  border-bottom: 1px solid ${colors.borderSoft};
  text-align: center;
`;

export const CloseButton = styled.button`
  position: absolute;
  top: max(8px, env(safe-area-inset-top));
  left: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  ${buttonReset}
  color: ${colors.textStrong};
  -webkit-text-fill-color: ${colors.textStrong};
  &:hover {
    background: ${colors.surfaceActive};
    color: ${colors.textStrong};
  }
`;

/** The only scrolling area: vertical only, so nothing inside can push the sheet sideways. */
export const Body = styled.div`
  flex: 1;
  min-height: 0;
  min-width: 0;
  overflow-x: hidden;
  overflow-y: auto;
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;
  padding: ${space.lg};
  padding-bottom: max(${space.lg}, env(safe-area-inset-bottom));
  & * {
    box-sizing: border-box;
  }
  & > * {
    max-width: 100%;
  }
`;
