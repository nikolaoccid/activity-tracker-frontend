import { ComponentType, lazy } from 'react';

import { reloadOnStaleRelease } from '../shared/utils/stale-release.ts';

/**
 * Each screen is its own chunk, so the landing page does not download the charts library or the admin forms.
 */
const lazyScreen = <K extends string>(load: () => Promise<Record<K, ComponentType>>, name: K) =>
  lazy(async () => ({ default: (await load().catch(reloadOnStaleRelease))[name] }));

export const LandingPage = lazyScreen(() => import('../features/landing'), 'LandingPage');
export const LoginPage = lazyScreen(() => import('../features/auth'), 'LoginPage');
export const Logout = lazyScreen(() => import('../features/auth'), 'Logout');
export const ChooseSchoolYear = lazyScreen(() => import('../features/school-year'), 'ChooseSchoolYear');
export const CreateSchoolYear = lazyScreen(() => import('../features/school-year'), 'CreateSchoolYear');
export const Dashboard = lazyScreen(() => import('../features/dashboard'), 'Dashboard');
export const Statistics = lazyScreen(() => import('../features/dashboard'), 'Statistics');
export const Settings = lazyScreen(() => import('../features/settings'), 'Settings');
export const SchoolYearsContainer = lazyScreen(() => import('../features/settings'), 'SchoolYearsContainer');
export const UserList = lazyScreen(() => import('../features/project-user'), 'UserList');
export const ReenrolPage = lazyScreen(() => import('../features/project-user'), 'ReenrolPage');
export const UserPage = lazyScreen(() => import('../features/project-user'), 'UserPage');
export const WizardDetailsStep = lazyScreen(() => import('../features/project-user'), 'WizardDetailsStep');
export const WizardEnrollStep = lazyScreen(() => import('../features/project-user'), 'WizardEnrollStep');
export const WizardActivitiesStep = lazyScreen(() => import('../features/project-user'), 'WizardActivitiesStep');
export const WizardRequestsStep = lazyScreen(() => import('../features/project-user'), 'WizardRequestsStep');
export const ProjectAssociateListViewWrapper = lazyScreen(
  () => import('../features/project-associate'),
  'ProjectAssociateListViewWrapper',
);
export const AssociatePage = lazyScreen(() => import('../features/project-associate'), 'AssociatePage');
export const CategoriesContainer = lazyScreen(() => import('../features/category'), 'CategoriesContainer');
