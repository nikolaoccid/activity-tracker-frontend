import styled from '@emotion/styled';
import { useTranslation } from 'react-i18next';
import { PiGlobeLight } from 'react-icons/pi';

import { config } from '../config.ts';
import { colors, fontSize, media, shadow } from './theme.ts';

/** Fixed bottom-right switch; keeps clear of the iOS home indicator. */
const Container = styled.button`
  position: fixed;
  right: max(8px, env(safe-area-inset-right));
  bottom: max(8px, env(safe-area-inset-bottom));
  z-index: 999;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 124px;
  height: 44px;
  ${media.desktop} {
    width: 115px;
    height: 38px;
  }
  padding: 0;
  overflow: hidden;
  background-color: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid ${colors.borderSoft};
  box-shadow: ${shadow.md};
  color: ${colors.textSlate};
  border-radius: 999px;
  cursor: pointer;
`;

const Option = styled.span<{ isActive: boolean }>`
  flex: 1;
  text-align: center;
  font-family: Axiforma;
  font-size: ${fontSize.sm};
  color: ${(props) => (props.isActive ? colors.blue700 : colors.textSlate)};
  font-weight: ${(props) => (props.isActive ? '700' : '500')};
`;

export function LanguagePicker() {
  const { t, i18n } = useTranslation();
  if (config.hideLanguagePicker) return null;
  const toggleLanguage = () => i18n.changeLanguage(i18n.language === 'en' ? 'hr' : 'en');

  return (
    <Container type="button" onClick={toggleLanguage} title={t('Change language')}>
      <Option isActive={i18n.language === 'en'}>EN</Option>
      <PiGlobeLight aria-hidden />
      <Option isActive={i18n.language === 'hr'}>HR</Option>
    </Container>
  );
}
