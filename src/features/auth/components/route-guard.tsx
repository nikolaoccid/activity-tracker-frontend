import { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { ClimbingBoxLoader } from 'react-spinners';

import { CenterContent, PageContainer } from '../../../shared/ui/common-styles.ts';
import { useAuthenticatedUser } from '../hooks/use-authenticated-user.ts';
interface RouteGuardProps {
  children: ReactNode;
  publicRoutes: string[];
  redirectTo: string;
}
export function RouteGuard({ children, publicRoutes, redirectTo }: RouteGuardProps) {
  const { data: user, isLoading, error } = useAuthenticatedUser();
  const { pathname } = useLocation();
  if (isLoading) {
    return (
      <PageContainer>
        <CenterContent>
          <ClimbingBoxLoader color="#2196f3" />
        </CenterContent>
      </PageContainer>
    );
  }
  if (publicRoutes.includes(pathname)) {
    return children;
  }
  if (!user || error) {
    return <Navigate to={redirectTo} />;
  }

  return children;
}
