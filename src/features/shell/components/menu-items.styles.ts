import styled from '@emotion/styled';
import { Link } from 'react-router-dom';

export const Section = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 20px 20px 5px 20px;
`;
export const SectionTitle = styled.h2`
  margin: 0;
  font-weight: 400;
  font-size: 12px;
  color: #afafaf;
`;
export const SectionItem = styled(Link)<{ active: boolean }>`
  color: inherit;
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 15px 15px 15px 10px;

  &:hover {
    border-radius: 10px;
    border-style: solid;
    border-width: 0px;
    background-color: #ffffff;
    color: #252424;
  }
  ${({ active }) =>
    active &&
    `
    border-radius: 10px;
    border-style: solid;
    border-width: 0px;
    background-color: #ffffff;
    color: #252424;
    font-weight: 500;
  `}
`;
export const SectionItemText = styled.span`
  font-size: 14px;
`;
