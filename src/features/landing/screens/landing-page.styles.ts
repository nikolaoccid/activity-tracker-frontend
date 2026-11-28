import styled from '@emotion/styled';
import { Link } from 'react-router-dom';

import hero from '/hero.jpeg';

import { buttonReset } from '../../../shared/ui/button-reset.ts';
import { colors, radius } from '../../../shared/ui/theme.ts';

export const LandingPageContainer = styled.div`
  width: 100%;
  height: 100vh;
  height: 100dvh;
  position: relative;
  background-position: 50% 50%;
  background-image: url(${hero});
  background-size: cover;
`;
export const Heading = styled.h1`
  color: ${colors.white};
  font-size: clamp(20px, 6vw, 2rem);
  overflow-wrap: anywhere;
  text-align: center;
`;
export const SubHeading = styled.h2`
  font-size: clamp(1rem, 4.5vw, 1.5rem);
  overflow-wrap: anywhere;
  color: ${colors.white};
  text-align: center;
`;
export const CTALink = styled(Link)`
  background-color: ${colors.blue700};
  font-weight: 800;
  text-transform: uppercase;
  border-radius: ${radius.md};
  padding: 15px 30px;
  color: ${colors.white};
`;
export const Overlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
`;
export const Center = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100%;
  gap: 25px;
  padding: 1em;
`;
export const CenterContent = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
`;
export const ArrowButton = styled.button`
  position: absolute;
  ${buttonReset}
  color: ${colors.white};
  -webkit-text-fill-color: ${colors.white};
  top: 90%;
  right: 50%;
`;
