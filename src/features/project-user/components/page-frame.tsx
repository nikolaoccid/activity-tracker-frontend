import styled from '@emotion/styled';
import { ReactNode } from 'react';

import { media } from '../../../shared/ui/theme.ts';
import { ContentContainer, DashboardContainer, DashboardHeader, Navigation } from '../../shell';

const PageBody = styled.div`
  box-sizing: border-box;
  width: 100%;
  max-width: 800px;
  margin: 0 auto;
  padding: 28px 28px 48px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  ${media.phone} {
    padding: 20px 16px 32px;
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
        <PageBody>{children}</PageBody>
      </ContentContainer>
    </DashboardContainer>
  );
}
