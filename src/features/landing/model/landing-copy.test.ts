import { describe, expect, it } from 'vitest';

import en from '../../../shared/i18n/locale/en.json';
import hr from '../../../shared/i18n/locale/hr.json';
import { facts, faq, features, showcase } from './landing-content.ts';

const strings = [
  ...facts,
  ...features.flatMap((feature) => [feature.title, feature.text]),
  ...showcase.flatMap((row) => [row.title, row.text]),
  ...faq.flatMap((item) => [item.q, item.a]),
];

describe('landing copy', () => {
  it('shows the English text as written (the key is the text)', () => {
    expect(strings.filter((text) => en.translation[text as keyof typeof en.translation] !== text)).toEqual([]);
  });

  it('has a Croatian text for every string, different from the English one', () => {
    const untranslated = strings.filter((text) => {
      const croatian = hr.translation[text as keyof typeof hr.translation];
      return !croatian || croatian === text;
    });
    expect(untranslated).toEqual([]);
  });

  it('does not call the people it serves children', () => {
    const offenders = [
      ...strings,
      ...strings.map((text) => hr.translation[text as keyof typeof hr.translation]),
    ].filter((text) => /\bchild(ren)?\b|\bdijet|\bdjec/i.test(text ?? ''));
    expect(offenders).toEqual([]);
  });
});
