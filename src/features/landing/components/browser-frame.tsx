import styled from '@emotion/styled';

import { colors, radius } from '../../../shared/ui/theme.ts';

const Frame = styled.div`
  overflow: hidden;
  border-radius: ${radius.xl};
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: ${colors.navy900};
  box-shadow: 0 30px 80px rgba(19, 82, 241, 0.28);
`;
const Bar = styled.div`
  display: flex;
  gap: 6px;
  padding: 10px 14px;
  background: rgba(255, 255, 255, 0.06);
  span {
    width: 10px;
    height: 10px;
    border-radius: ${radius.round};
    background: rgba(255, 255, 255, 0.25);
  }
`;
const Shot = styled.img`
  display: block;
  width: 100%;
  height: auto;
  max-height: 560px;
  object-fit: cover;
  object-position: top;
`;

export function BrowserFrame({ src, alt }: { src: string; alt: string }) {
  return (
    <Frame>
      <Bar aria-hidden>
        <span />
        <span />
        <span />
      </Bar>
      <Shot src={src} alt={alt} loading="lazy" />
    </Frame>
  );
}
