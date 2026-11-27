import styled from '@emotion/styled';

export const UsersHeader = styled.div`
  display: flex;
  flex-direction: column;
  padding: 25px 25px 10px;
  gap: 25px;
`;

export const HeaderTitle = styled.span`
  font-family: Axiforma;
  font-weight: bold;
  font-style: 20px;
`;

export const Divider = styled.hr`
  box-sizing: border-box;
  width: 100%;
  border: 1px solid #ececec;
  margin: 0;
`;

export const RowContainer = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;

  @media (max-width: 1100px) {
    flex-direction: column;
    gap: 20px;
  }
`;
