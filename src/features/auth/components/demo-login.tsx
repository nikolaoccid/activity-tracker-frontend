import styled from '@emotion/styled';
import { useTranslation } from 'react-i18next';
import { RiseLoader } from 'react-spinners';

import { config } from '../../../shared/config.ts';
import { Spinner } from '../../../shared/ui/spinner.tsx';
import { colors, radius } from '../../../shared/ui/theme.ts';
import { touchTarget } from '../../../shared/ui/touch.ts';
import { useLogin } from '../hooks/use-login.ts';

const Container = styled.div`
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  justify-content: center;
  border: 1px solid ${colors.blue200};
  border-radius: ${radius.lg};
  padding: 20px 24px;
  margin: 0;
  width: 100%;
  background: linear-gradient(135deg, ${colors.blue50}, ${colors.white});
`;

const Title = styled.h3`
  align-self: center;
`;
const Button = styled.button`
  color: ${colors.white};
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
    return <Spinner SpinnerComponent={RiseLoader} color={colors.blue500} />;
  }
  return (
    <Container>
      <Title>{t('Demo login')}</Title>
      <p>{t('Note: the database is restored every 45 minutes')}</p>
      <Button onClick={login}>DEMO</Button>
    </Container>
  );
};
