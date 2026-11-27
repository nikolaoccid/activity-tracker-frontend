import { breakpoints } from './theme.ts';
import { fontSize } from './theme.ts';
/**
 * Styles that only apply on touch screens and phones, to interpolate at the end of a styled component:
 * `touchTarget` gives 44px minimum height, `touchInput` also 16px text (iOS zooms into anything smaller).
 */
const TOUCH = `@media (pointer: coarse), (max-width: ${breakpoints.tablet}px)`;

export const touchTarget = `${TOUCH} { min-height: 44px; }`;
export const touchInput = `${TOUCH} { min-height: 44px; font-size: ${fontSize.md}; }`;
export const touchMinWidth = `${TOUCH} { min-width: 44px; }`;
