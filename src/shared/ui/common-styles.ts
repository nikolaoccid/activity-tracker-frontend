import styled from '@emotion/styled';

import { colors, fontSize, media, radius } from './theme.ts';
import { touchInput, touchTarget } from './touch.ts';

export const PageContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
  gap: 20px;
  padding: 1em;
`;

/** Hero beside the content; the hero stretches to the full height, stacked under 720px. */
export const FlexRowContainer = styled.div`
  display: flex;
  flex-direction: row;
  align-items: stretch;
  min-height: calc(100vh - var(--root-pad));
  min-height: calc(100dvh - var(--root-pad));
  width: 100%;
  ${media.compactNav} {
    flex-direction: column;
  }
`;

export const Select = styled.select`
  font-family: Axiforma, sans-serif;
  width: 100%;
  font-size: 1em;
  padding: 12px 16px;
  ${touchInput}
`;

export const Button = styled.button<{ backgroundColor?: string }>`
  background-color: ${(props) => props.backgroundColor ?? colors.blue600};
  font-weight: 500;
  font-family: Axiforma, sans-serif;
  font-size: ${fontSize.sm};
  border-radius: ${radius.md};
  padding: 8px 18px;
  color: ${colors.white};
  &:disabled {
    background-color: ${colors.gray200};
    color: ${colors.textDisabled};
  }
  ${touchTarget}
`;

export const SecondaryButton = styled(Button)`
  background: ${colors.white};
  color: ${colors.navy950};
  border: 1px solid ${colors.borderStrong};
  box-shadow: none;
  &:hover:not(:disabled) {
    background: ${colors.blue50};
    box-shadow: none;
  }
`;

export const CenterContent = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 100%;
  gap: 15px;
`;

export const FormField = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: 10px;
`;
export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: 100%;
`;

export const FormError = styled.div`
  color: ${colors.error};
  font-weight: 500;
`;

export const ProfileSubmenu = styled.div`
  display: flex;
  justify-content: space-between;
  flex-direction: row;
  align-items: center;
  gap: 30px;
  width: 100%;
`;
