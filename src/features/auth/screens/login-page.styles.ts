import styled from '@emotion/styled';

import { colors, media, radius, shadow } from '../../../shared/ui/theme.ts';
import { touchInput } from '../../../shared/ui/touch.ts';
import { touchTarget } from '../../../shared/ui/touch.ts';

/** Hero on the left, form on the right; stacked under 720px. The hero stretches to the full height. */
export const PageContainer = styled.main`
  display: flex;
  flex-direction: row;
  align-items: stretch;
  min-height: calc(100vh - var(--root-pad));
  min-height: calc(100svh - var(--root-pad));
  width: 100%;
  ${media.compactNav} {
    flex-direction: column;
  }
`;
export const FormContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  flex: 1 1 50%;
  min-width: 0;
  box-sizing: border-box;
  padding: 1rem;
  gap: 30px;
  background-color: ${colors.pageBg};
  ${media.compactNav} {
    padding-bottom: 80px; /* the floating language switch must not cover the Log in button */
  }
`;
export const Input = styled.input`
  box-sizing: border-box;
  width: 100%;
  padding: 0.75rem 1rem;
  margin-bottom: 0.75rem;
  ${touchInput}
`;
export const Button = styled.button`
  box-sizing: border-box;
  width: 100%;
  padding: 0.75rem 1rem;
  background: linear-gradient(135deg, ${colors.blue600}, ${colors.blue700});
  color: ${colors.white};
  border: none;
  cursor: pointer;
  &:disabled {
    background: ${colors.gray200};
    color: ${colors.textDisabled};
    box-shadow: none;
    cursor: not-allowed;
  }
  ${touchTarget}
`;
export const ErrorMessage = styled.p`
  color: ${colors.red};
  margin-top: 0.5rem;
`;
export const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  justify-content: center;
  align-items: center;
  width: 100%;
  max-width: 400px;
  padding: 36px;
  border-radius: ${radius.xl};
  background-color: ${colors.white};
  border: 1px solid ${colors.borderSoft};
  box-shadow: ${shadow.md};
  box-sizing: border-box;
  ${media.compactNav} {
    padding: 24px 20px;
  }
`;
export const InputContainer = styled.div`
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  width: 100%;
  justify-content: center;
  align-items: center;
`;
