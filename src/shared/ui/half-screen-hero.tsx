import styled from '@emotion/styled';

import { colors, media } from './theme.ts';
import { Wordmark } from './wordmark.tsx';

const HeroWrapper = styled.div<{ shouldHide: boolean }>`
  display: ${(props) => (props.shouldHide ? 'none' : 'flex')};
  flex: 1 1 50%;
  min-width: 0;
  position: relative;
  overflow: hidden;
  background: radial-gradient(60% 50% at 15% 10%, rgba(19, 82, 241, 0.6), transparent 70%),
    radial-gradient(55% 45% at 90% 85%, rgba(139, 124, 246, 0.45), transparent 70%), ${colors.navy950};
  ${media.compactNav} {
    flex: none;
    height: 160px;
  }
`;

const CenterLogo = styled.div`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  min-height: 160px;
  padding: 20px;
`;

export function HalfScreenHero({ shouldHide = false }) {
  return (
    <HeroWrapper shouldHide={shouldHide}>
      <CenterLogo>
        <Wordmark size={34} />
      </CenterLogo>
    </HeroWrapper>
  );
}
