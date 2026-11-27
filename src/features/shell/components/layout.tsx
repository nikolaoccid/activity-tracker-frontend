// Reset and document defaults for the signed-in screens. Loaded with this chunk, after the global styles,
// which is the order the screens were designed in (landing, login and year chooser use the bare globals).
import 'normalize.css';
import '../../../shared/ui/base.css';

import styled from '@emotion/styled';

/** Page frame: navigation on the left, content on the right (stacked on small screens). */
export const DashboardContainer = styled.div`
  display: flex;
  flex-direction: row;
  width: 100%;
  height: 100%;
  background-color: #ffffff;

  @media (max-width: 600px) {
    flex-direction: column;
    gap: 5px;
  }
`;

export const ContentContainer = styled.main`
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;

  @media (max-width: 600px) {
    padding-bottom: 64px; /* keeps the last rows clear of the fixed language switch */
  }
`;
