import styled from '@emotion/styled';
import { useTranslation } from 'react-i18next';
import { RiseLoader } from 'react-spinners';

import { config } from '../../../shared/config.ts';
import { Spinner } from '../../../shared/ui/spinner.tsx';
import { touchTarget } from '../../../shared/ui/touch.ts';
import { useLogin } from '../hooks/use-login.ts';

const Container = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  border: 1px solid #333;
  border-radius: 5px;
  padding: 1vw;
  margin: 2vw;
  width: 100%;
  background-color: #fafafa;
`;

const Title = styled.h3`
  align-self: center;
`;
const Button = styled.button`
  color: white;
  ${touchTarget}
`;

export const DemoLogin = () => {
  const { t } = useTranslation();
  const { login, isLoading } = useLogin({
    email: config.demo.email,
    password: config.demo.password,
  });
  if (!config.demo.enabled) return null;
  if (isLoading) {
    return <Spinner SpinnerComponent={RiseLoader} color={'#2196f3'} />;
  }
  return (
    <Container>
      <Title>{t('Demo login')}</Title>
      <p>{t('Note: Database restores every 45 minutes')}</p>
      <Button onClick={login}>DEMO</Button>
    </Container>
  );
};
