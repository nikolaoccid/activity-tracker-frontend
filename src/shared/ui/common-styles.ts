import styled from '@emotion/styled';

import { touchInput, touchTarget } from './touch.ts';

export const PageContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
  gap: 20px;
  padding: 1em;
`;

export const FlexRowContainer = styled.div`
  display: flex;
  flex-direction: row;
  @media (max-width: 670px) {
    flex-direction: column;
  }
`;

export const Select = styled.select`
  font-family: Axiforma, sans-serif;
  width: 100%;
  font-size: 1em;
  padding: 15px 20px;
  ${touchInput}
`;

export const Button = styled.button<{ backgroundColor?: string }>`
  background-color: ${(props) => props.backgroundColor ?? '#1352f1'};
  font-weight: normal;
  font-family: Axiforma, sans-serif;
  font-size: 12px;
  border-radius: 5px;
  padding: 5px 15px;
  color: white;
  &:disabled {
    background-color: lightgray;
    color: #4a4a4a;
  }
  ${touchTarget}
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
export const Form = styled.form<{ wide?: boolean }>`
  display: flex;
  flex-direction: column;
  gap: 45px;
  width: ${({ wide }) => (wide ? '100%' : '90%')};
`;

export const FormError = styled.div`
  color: #c0392b;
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
