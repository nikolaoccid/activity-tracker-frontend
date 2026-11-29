import { matchPath } from 'react-router-dom';

/**
 * Screens where the user is working through steps: the language switch stays out of the way there
 * (it floats over the form and the step buttons). It is still one tap away on every other screen.
 */
const focusFlowPatterns = [
  '/:startYear/users/new',
  '/:startYear/users/reenrol',
  '/:startYear/users/:userId/enroll',
  '/:startYear/users/:userId/activities/new',
  '/:startYear/users/:userId/requests/new',
];

export const isFocusFlow = (pathname: string) =>
  focusFlowPatterns.some((path) => matchPath({ path, end: true }, pathname) !== null);
