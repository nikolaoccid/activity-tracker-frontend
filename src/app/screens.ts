import { ComponentType, lazy } from 'react';

/**
 * Each screen is its own chunk, so the landing page does not download the charts library or the admin forms.
 */
const lazyScreen = <K extends string>(load: () => Promise<Record<K, ComponentType>>, name: K) =>
  lazy(async () => ({ default: (await load())[name] }));

export const LandingPage = lazyScreen(() => import('../features/landing'), 'LandingPage');
export const LoginPage = lazyScreen(() => import('../features/auth'), 'LoginPage');
export const Logout = lazyScreen(() => import('../features/auth'), 'Logout');
export const ChooseSchoolYear = lazyScreen(() => import('../features/school-year'), 'ChooseSchoolYear');
export const CreateSchoolYear = lazyScreen(() => import('../features/school-year'), 'CreateSchoolYear');
export const Dashboard = lazyScreen(() => import('../features/dashboard'), 'Dashboard');
export const Statistics = lazyScreen(() => import('../features/dashboard'), 'Statistics');
export const Settings = lazyScreen(() => import('../features/settings'), 'Settings');
export const SchoolYearsContainer = lazyScreen(() => import('../features/settings'), 'SchoolYearsContainer');
export const UserListContainer = lazyScreen(() => import('../features/project-user'), 'UserListContainer');
export const ProjectAssociateListViewWrapper = lazyScreen(
  () => import('../features/project-associate'),
  'ProjectAssociateListViewWrapper',
);
export const CategoriesContainer = lazyScreen(() => import('../features/category'), 'CategoriesContainer');
