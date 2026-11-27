import styled from '@emotion/styled';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

import backBttnImg from '/back-button.png';
const Content = styled.button`
  background: none;
  border: none;
  padding: 0;
  font: inherit;
  color: inherit;
  cursor: pointer;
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
