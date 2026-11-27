import styled from '@emotion/styled';
import { useTranslation } from 'react-i18next';
import { FaUserTie } from 'react-icons/fa6';

import { useAuthenticatedUser } from '../hooks/use-authenticated-user.ts';

const BadgeContainer = styled.div`
  display: flex;
  flex-direction: row;
  font-family: Axiforma;
  gap: 10px;
  @media (max-width: 600px) {
    gap: 6px;
    align-items: center;
  }
`;
const UserDetails = styled.div`
  display: flex;
  flex-direction: column;
  text-align: right;
`;
const UserText = styled.span`
  font-weight: 500;
  font-size: 14px;
  color: #252424;
  @media (max-width: 600px) {
    font-size: 12px;
    line-height: 16px;
  }
`;
const UserSubtext = styled.span`
  font-style: normal;
  font-size: 12px;
  color: #606060;
  @media (max-width: 600px) {
    font-size: 12px;
    line-height: 14px;
  }
`;
const ProfileImage = styled.div`
  flex: none;
  width: 42px;
  height: 42px;
  @media (max-width: 600px) {
    width: 34px;
    height: 34px;
  }
  background-color: #f1c40f;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
`;
export function UserBadge() {
  const { t } = useTranslation();
  const { data: user } = useAuthenticatedUser();
  return (
    <BadgeContainer>
      <UserDetails>
        <UserText>{user?.name}</UserText>
        <UserSubtext>{user?.role === 'admin' ? 'Administrator' : t('User')}</UserSubtext>
      </UserDetails>
      <ProfileImage>
        <FaUserTie />
      </ProfileImage>
    </BadgeContainer>
  );
}
