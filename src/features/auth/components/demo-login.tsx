import styled from '@emotion/styled';
import { useTranslation } from 'react-i18next';
import { RiseLoader } from 'react-spinners';

import { config } from '../../../shared/config.ts';
import { Spinner } from '../../../shared/ui/spinner.tsx';
import { colors, radius } from '../../../shared/ui/theme.ts';
import { touchTarget } from '../../../shared/ui/touch.ts';
import { useLogin } from '../hooks/use-login.ts';

const Container = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  border: 1px solid ${colors.textDarkest};
  border-radius: ${radius.md};
  padding: 1vw;
  margin: 2vw;
  width: 100%;
  background-color: ${colors.surfaceAlt};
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
