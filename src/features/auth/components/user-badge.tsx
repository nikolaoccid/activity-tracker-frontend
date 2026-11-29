import styled from '@emotion/styled';
import { useTranslation } from 'react-i18next';
import { FaUserTie } from 'react-icons/fa6';

import { colors, fontSize, media, radius } from '../../../shared/ui/theme.ts';
import { useAuthenticatedUser } from '../hooks/use-authenticated-user.ts';

const BadgeContainer = styled.div`
  display: flex;
  flex-direction: row;
  font-family: Axiforma;
  gap: 10px;
  ${media.phone} {
    gap: 12px;
    align-items: center;
  }
`;
const UserDetails = styled.div`
  display: flex;
  flex-direction: column;
  text-align: right;
  white-space: nowrap;
`;
const UserText = styled.span`
  font-weight: 500;
  font-size: ${fontSize.sm};
  color: ${colors.textStrong};
  ${media.phone} {
    font-size: ${fontSize.xs};
    line-height: 1.3;
  }
`;
const UserSubtext = styled.span`
  font-style: normal;
  ${media.tablet} {
    display: none; /* the role line goes first when the header gets tight */
  }
  font-size: ${fontSize.xs};
  color: ${colors.textMuted};
  ${media.phone} {
    display: inline; /* phones have room for it again: the bar is full width */
    font-size: ${fontSize.xs};
    line-height: 1.3;
    margin-top: 3px;
  }
`;
const ProfileImage = styled.div`
  flex: none;
  width: 42px;
  height: 42px;
  ${media.phone} {
    width: 34px;
    height: 34px;
  }
  background: linear-gradient(135deg, ${colors.blue500}, ${colors.violet400});
  color: ${colors.white};
  border-radius: ${radius.round};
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
