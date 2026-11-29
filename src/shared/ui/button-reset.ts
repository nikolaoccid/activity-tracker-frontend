/**
 * Strips every user-agent default from a button that is styled as text or an icon.
 * Safari (iOS) in particular paints default button colors, appearance and text fill that Chromium does not,
 * so such buttons state their own color explicitly after this.
 */
export const buttonReset = `
  -webkit-appearance: none;
  appearance: none;
  background: transparent;
  border: 0;
  border-radius: 0;
  box-shadow: none;
  margin: 0;
  padding: 0;
  font: inherit;
  letter-spacing: inherit;
  text-transform: none;
  text-align: inherit;
  color: inherit;
  -webkit-text-fill-color: currentColor;
  -webkit-tap-highlight-color: transparent;
  cursor: pointer;
`;
