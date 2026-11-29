import { ReactElement } from 'react';

import {
  AssociatePage,
  CategoriesContainer,
  ChooseSchoolYear,
  CreateSchoolYear,
  Dashboard,
  LandingPage,
  LoginPage,
  Logout,
  ProjectAssociateListViewWrapper,
  ReenrolPage,
  SchoolYearsContainer,
  Settings,
  Statistics,
  UserList,
  UserPage,
  WizardActivitiesStep,
  WizardDetailsStep,
  WizardEnrollStep,
  WizardRequestsStep,
} from './screens.ts';

export interface AppRoute {
  path: string;
  element: ReactElement;
}

/** Routes that render without a signed-in user. */
export const publicPaths = ['/', '/login', '/logout'];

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

  // Users: the list, the enrolment wizard (one URL per step), and one page per child. Edit sheets open over the page.
  { path: `${user}/`, element: <UserList /> },
  { path: `${user}/new`, element: <WizardDetailsStep /> },
  { path: `${user}/reenrol`, element: <ReenrolPage /> },
  { path: `${user}/:userId/enroll`, element: <WizardEnrollStep /> },
  { path: `${user}/:userId/activities/new`, element: <WizardActivitiesStep /> },
  { path: `${user}/:userId/requests/new`, element: <WizardRequestsStep /> },
  ...[
    '/:userId',
    '/:userId/edit',
    '/:userId/activities/:activityId',
    '/:userId/activities/:activityId/edit',
    '/:userId/activities/:activityId/request/:requestId/edit',
    '/:userId/activities/:activityId/request/new',
  ].map((suffix) => ({ path: `${user}${suffix}`, element: <UserPage /> })),

  // Associates: the list (with the add form as a sheet) and one page per club; its edit sheets open over the page.
  ...['', '/new'].map((suffix) => ({ path: `${associate}${suffix}`, element: associateList })),
  ...[
    '/:projectAssociateId',
    '/:projectAssociateId/edit',
    '/:projectAssociateId/activities/new',
    '/:projectAssociateId/activities/:activityId/edit',
  ].map((suffix) => ({ path: `${associate}${suffix}`, element: <AssociatePage /> })),

  ...['/categories', '/categories/new', '/categories/:categoryId/edit'].map((suffix) => ({
    path: `/:startYear${suffix}`,
    element: categories,
  })),
  ...['/school-years', '/school-years/new'].map((suffix) => ({ path: `/:startYear${suffix}`, element: schoolYears })),
];
