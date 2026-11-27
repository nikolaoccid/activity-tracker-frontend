import { useMutation, useQueryClient } from '@tanstack/react-query';
import i18n from 'i18next';
import { useNavigate } from 'react-router-dom';

import { isApiError, saveSession } from '../../../shared/api';
import { login } from '../api/auth.api.ts';

interface Credentials {
  email: string;
  password: string;
}

/** Signs in, stores the session and moves on to the school-year chooser. `errorMessages` is empty until a failure. */
export function useLogin({ email, password }: Credentials) {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: () => login({ email, password }),
    onSuccess: async ({ token }) => {
      saveSession(token);
      await queryClient.invalidateQueries();
      navigate('/school-year');
    },
  });

  const errorMessages = isApiError(mutation.error) ? mutation.error.messagesOr(i18n.t('Error, try again')) : [];
  return { isLoading: mutation.isLoading, login: () => mutation.mutate(), errorMessages };
}
