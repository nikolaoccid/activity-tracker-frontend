import styled from '@emotion/styled';
import { useTranslation } from 'react-i18next';

import { ApiErrorKind, isApiError } from '../api';
import { config } from '../config.ts';
import { Button } from './common-styles.ts';
import { space } from './theme.ts';

const Container = styled.div`
  small {
    max-width: 100%;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    text-align: left;
  }
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${space.md};
  padding: 2rem 1rem;
  text-align: center;
  font-family: Axiforma, sans-serif;
`;

const MESSAGE_KEYS: Partial<Record<ApiErrorKind, string>> = {
  network: 'Could not reach the server. Check your connection and try again.',
  timeout: 'The server took too long to answer. Try again.',
  forbidden: 'You do not have permission to see this.',
  'not-found': 'This item no longer exists.',
  server: 'The server had a problem. Try again in a moment.',
};

interface ErrorStateProps {
  /** Whatever a query or boundary caught; an ApiError picks a specific message. */
  error: unknown;
  /** Shows a retry button when given. */
  onRetry?: () => void;
}

/** What a screen shows instead of its data when loading it failed. */
export function ErrorState({ error, onRetry }: ErrorStateProps) {
  const { t } = useTranslation();
  const key = (isApiError(error) && MESSAGE_KEYS[error.kind]) || 'Something went wrong';
  return (
    <Container role="alert">
      <p>{t(key)}</p>
      {config.demo.enabled && key === 'Something went wrong' && (
        <small>
          {error instanceof Error
            ? [`${error.name}: ${error.message}`, ...(error.stack ?? '').split('\n').slice(1, 4)].join('\n')
            : String(error)}
        </small>
      )}
      {onRetry && <Button onClick={onRetry}>{t('Try again')}</Button>}
    </Container>
  );
}
