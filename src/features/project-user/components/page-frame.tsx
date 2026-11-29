import styled from '@emotion/styled';
import { ReactNode } from 'react';

import { media } from '../../../shared/ui/theme.ts';
import { ContentContainer, DashboardContainer, DashboardHeader, MOBILE_BAR_HEIGHT, Navigation } from '../../shell';

/** `filled`: at least one screen tall, so the step buttons of a short step still sit at the bottom edge. */
const PageBody = styled.div<{ filled: boolean }>`
  box-sizing: border-box;
  width: 100%;
  max-width: 800px;
  margin: 0 auto;
  padding: 28px 28px 48px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  ${({ filled }) =>
    filled &&
    'padding-bottom: 0; min-height: calc(100vh - var(--root-pad)); min-height: calc(100dvh - var(--root-pad));'}
  ${media.phone} {
    padding: 20px 16px ${({ filled }) => (filled ? '0' : '32px')};
  }
  ${media.compactNav} {
    ${({ filled }) =>
      filled && `min-height: calc(100dvh - var(--root-pad) - ${MOBILE_BAR_HEIGHT}px - env(safe-area-inset-top));`}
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
      <ContentContainer>
        {!bare && <DashboardHeader text={headerText} />}
        <PageBody filled={bare}>{children}</PageBody>
      </ContentContainer>
    </DashboardContainer>
  );
}
