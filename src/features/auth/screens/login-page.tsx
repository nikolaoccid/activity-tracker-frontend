import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { HalfScreenHero } from '../../../shared/ui/half-screen-hero.tsx';
import { DemoLogin } from '../components/demo-login.tsx';
import { useLogin } from '../hooks/use-login.ts';
import {
  Button,
  Content,
  ErrorMessage,
  FormContainer,
  Input,
  InputContainer,
  PageContainer,
} from './login-page.styles.ts';
export function LoginPage() {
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
