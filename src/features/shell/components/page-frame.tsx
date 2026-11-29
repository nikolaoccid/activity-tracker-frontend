import styled from '@emotion/styled';
import { ReactNode } from 'react';

import { media } from '../../../shared/ui/theme.ts';
import { DashboardHeader } from './dashboard-header.tsx';
import { ContentContainer, DashboardContainer } from './layout.tsx';
import { Navigation } from './navigation.tsx';

/** Step pages carry their own bottom clearance in the footer; the shared 60px for the language switch would sit under it. */
const StepContent = styled(ContentContainer)`
  && {
    padding-bottom: 0; /* beats the parent's media rule */
  }
`;

/**
 * `filled` (step pages): on desktop at least one screen tall, so the buttons of a short step sit at the bottom edge.
 * On phones the buttons are fixed to the screen, so the page needs no height of its own (a page sized to the
 * dynamic viewport resizes while the browser toolbars slide, which makes scrolling jerk) and only leaves room for them.
 */
const PageBody = styled.div<{ filled: boolean }>`
  box-sizing: border-box;
  width: 100%;
  max-width: 800px;
  margin: 0 auto;
  padding: 28px 28px 48px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  ${({ filled }) => filled && 'padding-bottom: 0; min-height: 100vh;'}
  ${media.compactNav} {
    ${({ filled }) => filled && 'min-height: 0;'}
  }
  ${media.phone} {
    padding: 20px 16px ${({ filled }) => (filled ? 'calc(92px + env(safe-area-inset-bottom))' : '32px')};
  }
`;

/** The signed-in frame (navigation, top bar) around a full page of the user flow. */
export function PageFrame({
  headerText,
  bare = false,
  children,
}: {
  headerText: string;
  /** No top bar: step flows give the space to the form. */
  bare?: boolean;
  children: ReactNode;
}) {
  return (
    <DashboardContainer>
      <Navigation />
      {bare ? (
        <StepContent>
          <PageBody filled>{children}</PageBody>
        </StepContent>
      ) : (
        <ContentContainer>
          <DashboardHeader text={headerText} />
          <PageBody filled={false}>{children}</PageBody>
        </ContentContainer>
      )}
    </DashboardContainer>
  );
}
