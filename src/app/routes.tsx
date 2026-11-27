import { ReactElement } from 'react';

import { LoginPage, Logout } from '../features/auth';
import { CategoriesContainer } from '../features/category';
import { Dashboard, Statistics } from '../features/dashboard';
import { LandingPage } from '../features/landing';
import { ProjectAssociateListViewWrapper } from '../features/project-associate';
import { UserListContainer } from '../features/project-user';
import { ChooseSchoolYear, CreateSchoolYear } from '../features/school-year';
import { SchoolYearsContainer, Settings } from '../features/settings';

export interface AppRoute {
  path: string;
  element: ReactElement;
}

/** Routes that render without a signed-in user. */
export const publicPaths = ['/', '/login', '/logout'];

const userList = <UserListContainer />;
const associateList = <ProjectAssociateListViewWrapper />;
const categories = <CategoriesContainer />;
const schoolYears = <SchoolYearsContainer />;

const user = '/:startYear/users';
const associate = '/:startYear/project-associates';

/** The public URL contract of the app. Paths here must not change without a redirect. */
export const appRoutes: AppRoute[] = [
  { path: '/', element: <LandingPage /> },
  { path: '/login', element: <LoginPage /> },
  { path: '/logout', element: <Logout /> },
  { path: '/school-year', element: <ChooseSchoolYear /> },
  { path: '/school-year/new', element: <CreateSchoolYear /> },
  { path: '/:startYear/dashboard', element: <Dashboard /> },
  { path: '/:startYear/statistics', element: <Statistics /> },
  { path: '/:startYear/settings', element: <Settings /> },

  // Users: one list screen, flyouts are chosen from the URL.
  ...[
    '',
    '/new',
    '/:userId/edit',
    '/:userId',
    '/:userId/enroll',
    '/:userId/activities/new',
    '/:userId/activities/:activityId/edit',
    '/:userId/activities/:activityId',
    '/:userId/activities/:activityId/request/:requestId/edit',
    '/:userId/activities/:activityId/request/new',
  ].map((suffix) => ({ path: `${user}${suffix || '/'}`, element: userList })),

  ...[
    '',
    '/new',
    '/:projectAssociateId',
    '/:projectAssociateId/edit',
    '/:projectAssociateId/activities/new',
    '/:projectAssociateId/activities/:activityId/edit',
  ].map((suffix) => ({ path: `${associate}${suffix}`, element: associateList })),

  ...['/categories', '/categories/new', '/categories/:categoryId/edit'].map((suffix) => ({
    path: `/:startYear${suffix}`,
    element: categories,
  })),
  ...['/school-years', '/school-years/new'].map((suffix) => ({ path: `/:startYear${suffix}`, element: schoolYears })),
];
