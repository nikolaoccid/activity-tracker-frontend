// Reset and document defaults for the signed-in screens. Loaded with this chunk, after the global styles,
// which is the order the screens were designed in (landing, login and year chooser use the bare globals).
import 'normalize.css';
import '../../../shared/ui/base.css';

import styled from '@emotion/styled';

import { colors, media } from '../../../shared/ui/theme.ts';

/** Height of the dark top bar on phones; the page header sticks right below it. */
export const MOBILE_BAR_HEIGHT = 64;

/** Page frame: navigation on the left, content on the right (stacked on small screens). */
export const DashboardContainer = styled.div`
  display: flex;
  flex-direction: row;
  width: 100%;
  height: 100%;
  background-color: ${colors.pageBg};

  ${media.compactNav} {
    flex-direction: column;
  }
`;

/** Tablets and touch laptops: the sidebar keeps its width and stays in view while the content scrolls. */
export const TABLET_SIDEBAR = '@media (min-width: 721px) and (max-width: 1100px), (min-width: 721px) and (hover: none)';

export const ContentContainer = styled.main`
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;

  ${media.tablet} {
    padding-bottom: calc(60px + env(safe-area-inset-bottom)); /* clears the fixed language switch */
  }

  ${TABLET_SIDEBAR} {
    min-width: 0; /* wide content (charts) must not squeeze the sidebar */
  }
`;
