import styled from '@emotion/styled';

import { colors, media, space } from '../../../shared/ui/theme.ts';
import { touchInput } from '../../../shared/ui/touch.ts';
import { touchTarget } from '../../../shared/ui/touch.ts';

/** Hero on the left, form on the right; stacked under 720px. The hero stretches to the full height. */
export const PageContainer = styled.main`
  display: flex;
  flex-direction: row;
  align-items: stretch;
  min-height: 100vh;
  min-height: 100dvh;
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
`;
export const Input = styled.input`
  width: 90%;
  padding: 0.5rem;
  margin-bottom: 0.5rem;
  ${touchInput}
`;
export const Button = styled.button`
  padding: 0.5rem 1rem;
  background-color: ${colors.textDarkest};
  color: ${colors.white};
  border: none;
  cursor: pointer;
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
  width: 80%;
  ${media.compactNav} {
    width: 100%;
    padding: ${space.sm} 0 80px;
  }
`;
export const InputContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  justify-content: center;
  align-items: center;
`;
