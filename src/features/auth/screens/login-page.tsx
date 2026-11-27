import styled from '@emotion/styled';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { HalfScreenHero } from '../../../shared/ui/half-screen-hero.tsx';
import { touchInput } from '../../../shared/ui/touch.ts';
import { touchTarget } from '../../../shared/ui/touch.ts';
import { DemoLogin } from '../components/demo-login.tsx';
import { useLogin } from '../hooks/use-login.ts';
const PageContainer = styled.main`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: start;
  @media (max-width: 670px) {
    flex-direction: column;
    align-items: stretch;
  }
`;

const FormContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
  width: 50%;
  height: 92vh;
  padding: 1rem;
  gap: 30px;
  @media (max-width: 800px) {
    width: 100%;
  }
  @media (max-width: 670px) {
    height: auto;
    box-sizing: border-box;
  }
`;

const Input = styled.input`
  width: 90%;
  padding: 0.5rem;
  margin-bottom: 0.5rem;
  ${touchInput}
`;

const Button = styled.button`
  padding: 0.5rem 1rem;
  background-color: #333;
  color: white;
  border: none;
  cursor: pointer;
  ${touchTarget}
`;

const ErrorMessage = styled.p`
  color: red;
  margin-top: 0.5rem;
`;
const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  justify-content: center;
  align-items: center;
  height: 100vh;
  width: 80%;
  @media (max-width: 670px) {
    height: auto;
    width: 100%;
    padding: 8px 0 80px;
  }
`;
const InputContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  justify-content: center;
  align-items: center;
`;
function LoginPage() {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, isLoading, errorMessages } = useLogin({ email, password });

  return (
    <>
      <PageContainer>
        <HalfScreenHero />
        <FormContainer>
          <Content>
            <DemoLogin />
            <h1>{t('Login')}</h1>
            <InputContainer>
              <Input
                type="email"
                placeholder={t('Email')}
                aria-label={t('Email')}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <Input
                type="password"
                placeholder={t('Password')}
                aria-label={t('Password')}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </InputContainer>
            <Button onClick={login} disabled={email === '' || password === '' || isLoading}>
              {t('Log in')}
            </Button>
            {errorMessages.map((error, index) => (
              <ErrorMessage key={index}>{error}</ErrorMessage>
            ))}
          </Content>
        </FormContainer>
      </PageContainer>
    </>
  );
}

export default LoginPage;
