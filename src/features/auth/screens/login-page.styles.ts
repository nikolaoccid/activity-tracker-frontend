import styled from '@emotion/styled';

import { colors, media, space } from '../../../shared/ui/theme.ts';
import { touchInput } from '../../../shared/ui/touch.ts';
import { touchTarget } from '../../../shared/ui/touch.ts';

export const PageContainer = styled.main`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: start;
  ${media.phone} {
    flex-direction: column;
    align-items: stretch;
  }
`;
export const FormContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
  width: 50%;
  height: 92vh;
  padding: 1rem;
  gap: 30px;
  ${media.tablet} {
    width: 100%;
  }
  ${media.phone} {
    height: auto;
    box-sizing: border-box;
  }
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
  height: 100vh;
  width: 80%;
  ${media.phone} {
    height: auto;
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
