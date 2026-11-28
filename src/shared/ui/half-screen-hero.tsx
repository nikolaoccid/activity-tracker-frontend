import styled from '@emotion/styled';
import { useTranslation } from 'react-i18next';

import { colors, media } from './theme.ts';

const HeroContainer = styled.div`
  background-image: url('/hero-school-year-chooser.png');
  background-repeat: no-repeat;
  background-size: cover;
  width: 100%;
`;
const HeroWrapper = styled.div<{ shouldHide: boolean }>`
  display: ${(props) => (props.shouldHide ? 'none' : 'flex')};
  flex: 1 1 50%;
  min-width: 0;
  background-color: ${colors.navy900};
  ${media.compactNav} {
    flex: none;
    height: 160px;
  }
`;
const Logo = styled.span`
  font-family: 'Mr Dafoe', cursive;
  line-height: 1.5;
  font-weight: 400;
  font-style: normal;
  font-size: 2.5em;
  transform: rotate(-4deg);
  color: ${colors.white};

  ${media.phone} {
    font-size: 1.5em;
  }
`;
const CenterLogo = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
  min-height: 160px;
  padding: 20px;
`;
export function HalfScreenHero({ shouldHide = false }) {
  const { t } = useTranslation();
  return (
    <HeroWrapper shouldHide={shouldHide}>
      <HeroContainer>
        <CenterLogo>
          <Logo>{t('Activity Tracker')}</Logo>
        </CenterLogo>
      </HeroContainer>
    </HeroWrapper>
  );
}
