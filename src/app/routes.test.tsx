import { describe, expect, it } from 'vitest';

import { appRoutes, publicPaths } from './routes.tsx';

// The URLs are a public contract (bookmarks, links in emails): changing one is a breaking change.
const EXPECTED_PATHS = [
  '/',
  '/login',
  '/logout',
  '/school-year',
  '/school-year/new',
  '/:startYear/dashboard',
  '/:startYear/statistics',
  '/:startYear/settings',
  '/:startYear/users/',
  '/:startYear/users/new',
  '/:startYear/users/reenrol',
  '/:startYear/users/:userId/edit',
  '/:startYear/users/:userId',
  '/:startYear/users/:userId/enroll',
  '/:startYear/users/:userId/activities/new',
  '/:startYear/users/:userId/requests/new',
  '/:startYear/users/:userId/activities/:activityId/edit',
  '/:startYear/users/:userId/activities/:activityId',
  '/:startYear/users/:userId/activities/:activityId/request/:requestId/edit',
  '/:startYear/users/:userId/activities/:activityId/request/new',
  '/:startYear/project-associates',
  '/:startYear/project-associates/new',
  '/:startYear/project-associates/:projectAssociateId',
  '/:startYear/project-associates/:projectAssociateId/edit',
  '/:startYear/project-associates/:projectAssociateId/activities/new',
  '/:startYear/project-associates/:projectAssociateId/activities/:activityId/edit',
  '/:startYear/categories',
  '/:startYear/categories/new',
  '/:startYear/categories/:categoryId/edit',
  '/:startYear/school-years',
  '/:startYear/school-years/new',
];

describe('app routes', () => {
  it('keeps every public URL', () => {
    expect(appRoutes.map((r) => r.path).sort()).toEqual([...EXPECTED_PATHS].sort());
  });

  it('declares each path once', () => {
    const paths = appRoutes.map((r) => r.path);
    expect(new Set(paths).size).toBe(paths.length);
  });

  it('serves landing, login and logout without a session', () => {
    expect(publicPaths).toEqual(['/', '/login', '/logout']);
  });
});
