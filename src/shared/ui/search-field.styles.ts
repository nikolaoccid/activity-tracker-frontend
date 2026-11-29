import styled from '@emotion/styled';
import { MdSearch } from 'react-icons/md';

import { buttonReset } from './button-reset.ts';
import { colors, fontSize, media, radius } from './theme.ts';
import { touchInput } from './touch.ts';

export const Wrapper = styled.div`
  position: relative;
  flex: 1;
  max-width: 310px;
  margin-right: 10px;
  ${media.tablet} {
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
  border-radius: ${radius.md};
  border: 1px solid ${colors.borderStrong};
  font-family: Axiforma;
  font-style: normal;
  font-size: ${fontSize.md};
  background-color: ${colors.white};
  color: ${colors.textBody};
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
  color: ${colors.textSlate};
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
  color: ${colors.textBody};
  -webkit-text-fill-color: ${colors.textBody};
`;
