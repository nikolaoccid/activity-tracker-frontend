import styled from '@emotion/styled';
import { Link } from 'react-router-dom';

import { buttonReset } from '../../../shared/ui/button-reset.ts';
import { colors, media, radius, space } from '../../../shared/ui/theme.ts';
import { MOBILE_BAR_HEIGHT, TABLET_SIDEBAR } from './layout.tsx';

/** On phones this is the dark top bar: it sticks to the top, the menu opens as a panel under it. */
export const NavigationContainer = styled.nav`
  display: flex;
  flex-direction: column;
  padding: 24px 20px 0px;

  background: linear-gradient(180deg, ${colors.navy900} 0%, ${colors.navy950} 100%);
  color: ${colors.textOnDark};

  font-family: Axiforma;
  line-height: 1.5;
  font-weight: 400;

  ${TABLET_SIDEBAR} {
    flex-shrink: 0;
    width: clamp(220px, 24vw, 300px);
    position: sticky;
    top: 0;
    align-self: flex-start;
    height: 100vh;
    height: 100dvh;
    box-sizing: border-box;
    overflow-y: auto;
  }

  ${media.compactNav} {
    position: sticky;
    top: 0;
    z-index: 50;
    align-self: stretch;
    height: auto;
    padding: env(safe-area-inset-top) ${space.lg} 0;
    background: ${colors.navy900};
    border-radius: 0;
  }

  /* short screens (folded flip phones, landscape): the bar scrolls away instead of eating the view */
  @media (max-height: 500px) {
    position: relative;
    height: auto;
    /* the menu is shorter than the screen here: round where it ends */
    padding-bottom: ${space.lg};
    border-radius: 0 0 ${radius.xl} 0;
  }
`;
export const SectionContainer = styled.div<{ isOpen: boolean }>`
  ${media.compactNav} {
    display: ${(props) => (props.isOpen ? 'flex' : 'none')};
    flex-direction: column;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    max-height: calc(100vh - ${MOBILE_BAR_HEIGHT}px - env(safe-area-inset-top));
    max-height: calc(100dvh - ${MOBILE_BAR_HEIGHT}px - env(safe-area-inset-top));
    overflow-y: auto;
    padding-bottom: ${space.md};
    background-color: ${colors.navy900};
    border-radius: 0 0 ${radius.xl} ${radius.xl};
    box-shadow: 0 16px 32px rgba(5, 16, 51, 0.35);
  }
`;
export const MenuButton = styled.button`
  ${buttonReset}
  display: none;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  color: ${colors.white};
  -webkit-text-fill-color: ${colors.white};
  ${media.compactNav} {
    display: flex;
  }
`;
export const LogoSection = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 20px;
  ${media.compactNav} {
    /* menu button | centered logo | spacer of the same width keeps the logo in the middle */
    display: grid;
    grid-template-columns: 44px 1fr 44px;
    height: ${MOBILE_BAR_HEIGHT}px;
    padding-bottom: 0;
    text-align: center;
  }
`;
export const Logo = styled(Link)`
  display: inline-flex;
  align-items: center;
  text-decoration: none;
  ${media.compactNav} {
    justify-self: center;
    min-height: 44px;
  }
`;
