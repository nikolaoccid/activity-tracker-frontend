import styled from '@emotion/styled';
import { useTranslation } from 'react-i18next';
import { PiGlobeLight } from 'react-icons/pi';

import { config } from '../config.ts';

const Container = styled.div<{ hidePicker: boolean }>`
  display: ${(props) => (props.hidePicker ? 'none' : 'block')};
  position: fixed;
  bottom: 0;
  right: 0;
  z-index: 999;
  cursor: pointer;
  padding: clamp(6px, 1vw, 14px);
`;

const Slider = styled.div`
  width: clamp(92px, 9vw, 150px);
  height: clamp(32px, 3vw, 46px);
  background-color: #ccc;
  border-radius: clamp(8px, 1vw, 14px);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
`;

const Option = styled.div<{ isActive: boolean }>`
  flex: 1;
  text-align: center;
  padding: clamp(4px, 1vw, 12px);
  font-family: Axiforma;
  font-size: clamp(12px, 1vw, 16px);
  color: ${(props) => (props.isActive ? '#000' : '#333')};
  font-weight: ${(props) => (props.isActive ? 'bold' : 'normal')};
  transition:
    color 0.3s ease,
    font-weight 0.3s ease;
`;

export function LanguagePicker() {
  const { i18n } = useTranslation();
  const toggleLanguage = async () => {
    const newLanguage = i18n.language === 'en' ? 'hr' : 'en';
    await i18n.changeLanguage(newLanguage);
  };

  return (
    <Container onClick={toggleLanguage} hidePicker={config.hideLanguagePicker}>
      <Slider>
        <Option isActive={i18n.language === 'en'}>EN</Option>
        <PiGlobeLight />
        <Option isActive={i18n.language === 'hr'}>HR</Option>
      </Slider>
    </Container>
  );
}
