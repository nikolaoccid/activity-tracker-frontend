import { useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

import { clearSession } from '../../../shared/api';

export function Logout() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  useEffect(() => {
    clearSession();
    queryClient.clear();
    navigate('/');
  }, [navigate, queryClient]);

  return <h1>{t('Log out')}</h1>;
}
