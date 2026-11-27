import styled from '@emotion/styled';
import { Link } from 'react-router-dom';

import hero from '/hero.jpeg';

import { buttonReset } from '../../../shared/ui/button-reset.ts';

export const LandingPageContainer = styled.div`
  width: 100%;
  height: 100vh;
  position: relative;
  background-position: 50% 50%;
  background-image: url(${hero});
  background-size: cover;
`;
export const Heading = styled.h1`
  color: white;
  font-size: 2rem;
  text-align: center;
`;
export const SubHeading = styled.h2`
  font-size: 1.5rem;
  color: white;
  text-align: center;
`;
export const CTALink = styled(Link)`
  background-color: #1565c0;
  font-weight: 800;
  text-transform: uppercase;
  border-radius: 5px;
  padding: 15px 30px;
  color: white;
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
  color: #fff;
  -webkit-text-fill-color: #fff;
  top: 90%;
  right: 50%;
`;
