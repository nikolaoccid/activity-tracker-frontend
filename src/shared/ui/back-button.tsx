import styled from '@emotion/styled';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

import backBttnImg from '/back-button.png';

import { buttonReset } from './button-reset.ts';
const Content = styled.button`
  ${buttonReset}
  color: #253640;
  -webkit-text-fill-color: #253640;
  min-height: 44px;
  display: flex;
  flex: 1;
  flex-direction: row;
  align-items: center;
  gap: 10px;
`;
const Img = styled.img`
  max-width: 30px;
`;

export function BackButton() {
  const { t } = useTranslation();
  const navigation = useNavigate();

  const handleBack = () => {
    navigation(-1);
  };
  return (
    <Content type="button" onClick={handleBack}>
      <Img src={backBttnImg} alt="" />
      <h3>{t('Back')}</h3>
    </Content>
  );
}
