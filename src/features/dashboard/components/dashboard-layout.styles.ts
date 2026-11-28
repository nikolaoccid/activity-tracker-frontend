import styled from '@emotion/styled';

import { media } from '../../../shared/ui/theme.ts';

/** One dashboard tab: hidden (not unmounted) while another tab is selected. */
export const Container = styled.div<{ show: boolean }>`
  display: ${(props) => (props.show ? 'flex' : 'none')};
  flex-direction: column;
  gap: 30px;
`;

/** Side by side on wide screens, stacked and centered below 900px. */
export const Row = styled.div`
  display: flex;
  flex-direction: row;
  gap: 30px;

  ${media.tablet} {
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 50px;
  }
`;

export const Column = styled.div<{ gap?: string }>`
  display: flex;
  flex-direction: column;
  width: 50%;
  gap: ${(props) => props.gap ?? ''};

  ${media.tablet} {
    width: 100%;
  }
`;
