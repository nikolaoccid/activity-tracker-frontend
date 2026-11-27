import styled from '@emotion/styled';
import { MdSearch } from 'react-icons/md';

import { buttonReset } from './button-reset.ts';
import { touchInput } from './touch.ts';

export const Wrapper = styled.div`
  position: relative;
  flex: 1;
  max-width: 310px;
  margin-right: 10px;
  @media (max-width: 900px) {
    width: 100%;
    max-width: none;
    margin-right: 0;
  }
`;

export const Input = styled.input`
  width: 100%;
  &[type='search'] {
    box-sizing: border-box; /* the reset stylesheet makes search inputs content-box */
  }
  padding-left: 36px;
  padding-right: 48px;
  border-radius: 15px;
  border-width: 0;
  font-family: Axiforma;
  font-style: normal;
  font-size: 16px;
  background-color: #f5f5f5;
  color: #253640;
  ${touchInput}
  &::-webkit-search-cancel-button {
    -webkit-appearance: none;
  }
`;

export const Icon = styled(MdSearch)`
  position: absolute;
  left: 10px;
  top: 50%;
  transform: translateY(-50%);
  color: #5f6b73;
  pointer-events: none;
`;

export const ClearButton = styled.button`
  ${buttonReset}
  position: absolute;
  right: 0;
  top: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 100%;
  min-height: 44px;
  color: #253640;
  -webkit-text-fill-color: #253640;
`;
