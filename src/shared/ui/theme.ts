/**
 * Design tokens: the only place raw colors, breakpoints and the type/space/radius scales are written down.
 * Components import from here; `theme-guard.test.ts` fails on a hex color anywhere else.
 */

/** Distinct values stay distinct tokens (e.g. the two muted greys): merging them would shift pixels. */
export const colors = {
  white: '#ffffff',
  black: '#000000',
  gray: '#808080',
  red: '#ff0000',

  // text
  textStrong: '#252424',
  textBody: '#253640',
  textMuted: '#606060',
  textMutedAlt: '#696969',
  textFaint: '#6b6b6b',
  textSlate: '#5f6b73',
  textDarkest: '#333333',
  textDark: '#3d3d3d',
  textDarker: '#424242',
  textDisabled: '#4a4a4a',
  textOnDark: '#afafaf',
  link: '#646cff',

  // brand
  navy950: '#051033',
  navy900: '#041643',
  navy800: '#00193f',
  navy700: '#00265f',
  navy600: '#004279',
  blue700: '#1565c0',
  blue600: '#1352f1',
  blue500: '#2196f3',
  blue200: '#9bb8e0',
  blue100: '#e0e9ff',
  slateBlue: '#3e5c74',
  orange: '#f39e21',
  amber: '#f1c40f',
  pageBg: '#f4f6fb',
  borderSoft: '#e6eaf2',
  blue50: '#eef3ff',
  successSoft: '#e3f6e8',
  successText: '#1b6b34',
  dangerSoft: '#fde8e8',
  dangerText: '#a12626',
  slateSoft: '#e8edf3',
  slateText: '#475569',
  violet400: '#8b7cf6',
  teal300: '#5eead4',

  // surfaces and borders
  gray200: '#d3d3d3',
  gray300: '#cccccc',
  borderStrong: '#d6d7da',
  borderMuted: '#e6e7ea',
  border: '#eaedef',
  borderLight: '#ececec',
  surfaceActive: '#f1f1f1',
  surfaceInput: '#f5f5f5',
  surfaceAlt: '#fafafa',
  surfaceHover: '#faf9f9',

  // status
  success: '#2e7d32',
  danger: '#c62828',
  error: '#c0392b',
  dotGreen: '#22a559',
  dotRed: '#e5484d',
  dotYellow: '#f5b301',
  dotPending: '#ece61b',

  // dashboard widgets and school-year cards
  widgetYellow: '#fec949',
  widgetCyan: '#b4ffff',
  widgetGreen: '#e4ffe0',
  widgetPink: '#ffe0e0',
  pink100: '#ffe0fa',
  pink900: '#5f004f',
  sand100: '#fff8e0',
  sand900: '#5f4400',
  mint100: '#eaffe0',
  mint900: '#005f31',

  // charts
  chartPurple: '#7c6cf0',
  chartGreen: '#2fbf9b',
  chartYellow: '#fbbf24',
  chartOrange: '#ff8a5b',
  chartPink: '#e667c9',
  chartBlue: '#2f6bff',
} as const;

/** Layout breakpoints (px). Phones stack and use cards; tablets lose the wide table layouts; `wide` is the toolbar wrap. */
export const breakpoints = { phone: 600, compactNav: 720, tablet: 900, wide: 1100 } as const;

export const media = {
  phone: `@media (max-width: ${breakpoints.phone}px)`,
  /** Where the dark top bar replaces the sidebar: a sidebar there would take half of a big-font phone or a folded tablet. */
  compactNav: `@media (max-width: ${breakpoints.compactNav}px)`,
  tablet: `@media (max-width: ${breakpoints.tablet}px)`,
  wide: `@media (max-width: ${breakpoints.wide}px)`,
  /** Real desktops: a fine pointer and more room than a tablet. */
  desktop: `@media (pointer: fine) and (min-width: ${breakpoints.tablet + 1}px)`,
  aboveTablet: `@media (min-width: ${breakpoints.tablet + 1}px)`,
} as const;

export const fontSize = { xs: '12px', sm: '14px', md: '16px', lg: '18px', xl: '24px' } as const;

export const radius = { sm: '6px', md: '10px', lg: '14px', xl: '18px', round: '50%' } as const;

export const shadow = {
  sm: '0 1px 2px rgba(16, 24, 40, 0.05)',
  md: '0 4px 16px rgba(16, 24, 40, 0.07)',
  lg: '0 20px 50px rgba(16, 24, 40, 0.14)',
} as const;

export const space = { xs: '4px', sm: '8px', md: '12px', lg: '16px', xl: '24px' } as const;

const cssName = (name: string) =>
  name
    .replace(/([a-z])([A-Z])/g, '$1-$2')
    .replace(/([a-zA-Z])(\d)/g, '$1-$2')
    .toLowerCase();

/** The same colors as CSS custom properties (`--color-text-strong`), for the plain stylesheets. */
export function colorVariables(): Record<string, string> {
  return Object.fromEntries(Object.entries(colors).map(([name, value]) => [`--color-${cssName(name)}`, value]));
}
