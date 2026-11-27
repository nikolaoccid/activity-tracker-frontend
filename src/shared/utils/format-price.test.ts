import { describe, expect, it } from 'vitest';

import { formatPrice } from './format-price.ts';

describe('formatPrice', () => {
  it('appends the unit to a positive amount', () => {
    expect(formatPrice(50, 'Free')).toBe('50EUR');
    expect(formatPrice(20, 'Free', '€')).toBe('20€');
  });

  it.each([0, null, undefined, -1])('says "free" for %s', (value) => {
    expect(formatPrice(value, 'Free')).toBe('Free');
  });
});
