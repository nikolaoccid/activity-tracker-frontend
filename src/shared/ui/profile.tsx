import styled from '@emotion/styled';

/** Layout pieces shared by the user and associate profile flyouts. */
export const ProfileContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  font-family: Axiforma;
`;

export const ProfileHeader = styled.h2`
  //margin-bottom: 10px;
`;

export const Row = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
`;

export const HeaderContainer = styled.div`
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
`;

export const ProfileItem = styled.div`
  display: flex;
  align-items: center;
  margin: 5px 0;
`;

export const Label = styled.span`
  font-weight: bold;
  margin-right: 10px;
  font-size: 14px;
`;

export const Value = styled.span`
  font-weight: normal;
  font-size: 14px;
`;

export const HeaderWithShadow = styled.div`
  display: flex;
  flex: 1;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 50px;
  background-color: white;
  box-shadow: 0px 2px 5px -1px rgba(0, 0, 0, 0.2);
`;

export const CenterContainer = styled.div`
  display: flex;
  flex: 1;
  justify-content: center;
  align-items: center;
`;

export const RightContainer = styled.div`
  margin-left: auto;
  padding: 10px;
`;

/** Panel body; `current={false}` hides it (used for tabs). */
export const Section = styled.div<{ current?: boolean }>`
  display: ${(props) => (props.current === false ? 'none' : 'flex')};
  flex-direction: column;
  justify-content: flex-start;
  width: 100%;
  padding: 20px;
  height: 30vh;
`;
