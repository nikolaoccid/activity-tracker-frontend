import styled from '@emotion/styled';
import { MutableRefObject } from 'react';
import { useTranslation } from 'react-i18next';
import { GoDotFill } from 'react-icons/go';

import { colors, media, radius, space } from '../../../shared/ui/theme.ts';

const Container = styled.div`
  display: flex;
  flex-direction: row;
  padding: 1vw;
  border: 1px solid ${colors.borderMuted};
  border-radius: 1vw;
  margin: 3vw;
  box-shadow: 0 4px 4px rgba(18, 22, 39, 0.02);
  ${media.tablet} {
    flex-direction: column;
    margin: ${space.lg};
    padding: ${space.sm};
    border-radius: ${radius.lg};
  }
`;
const LeftContent = styled.div`
  display: flex;
  flex-direction: column;
  padding: 2.5vw;
  box-sizing: border-box;
  width: 40%;
  gap: 1.85vw;
  ${media.tablet} {
    width: 100%;
    padding: ${space.lg};
    gap: ${space.md};
  }
`;
const RightContent = styled.div`
  display: flex;
  box-sizing: border-box;
  width: 60%;
  padding: 0.75vw;
  ${media.tablet} {
    width: 100%;
    padding: ${space.sm};
  }

  background:
    linear-gradient(rgba(255, 255, 255, 0.8), rgba(255, 255, 255, 0.5)),
    url('/landing-page/section-background.jpeg') no-repeat;

  background-size: cover;
  border-radius: 1vw;
`;
const Image = styled.img`
  width: 100%;
  height: 100%;
  border-radius: 1vw;
`;
const HeaderTitle = styled.p`
  font-family: Axiforma;
  font-weight: bold;
  font-size: 1.5em;
  overflow-wrap: anywhere;
`;
const Subtext = styled.span`
  font-family: Axiforma;
  font-style: normal;
  font-size: 1.1em;
  overflow-wrap: anywhere;
  color: ${colors.textMuted};
`;
const SubtextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2vw;
`;
interface LandingSectionProps {
  title: string;
  subtext: string[];
  picture: string;
  forwardRef?: MutableRefObject<HTMLDivElement | null>;
}
export function LandingSection({ title, subtext, picture, forwardRef }: LandingSectionProps) {
  const { t } = useTranslation();
  return (
    <Container ref={forwardRef}>
      <LeftContent>
        <HeaderTitle>{t(title)}</HeaderTitle>
        <SubtextContainer>
          {subtext.map((text) => (
            <Subtext key={text}>
              <GoDotFill size={15} color={colors.navy950} /> {t(text)}
            </Subtext>
          ))}
        </SubtextContainer>
      </LeftContent>
      <RightContent>
        <Image src={picture} alt={'image'} />
      </RightContent>
    </Container>
  );
}
