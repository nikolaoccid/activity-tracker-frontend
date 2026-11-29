import { describe, expect, it } from 'vitest';

import { activeMenuItem, menuSections } from './menu-sections.ts';

const menu = (languagePickerShown: boolean) =>
  menuSections({
    t: ((key: string) => key) as never,
    startYear: '2025',
    yearTitle: '2025 / 2026',
    languagePickerShown,
  });
const sections = menu(false);

describe('menuSections', () => {
  it('points every year-scoped entry at the year in the URL', () => {
    const hrefs = sections.flatMap((s) => s.items.map((i) => i.href));
    expect(hrefs).toContain('/2025/dashboard');
    expect(hrefs).toContain('/2025/project-associates');
    expect(hrefs).toContain('/logout');
  });

  it('titles the year section with the school year', () => {
    expect(sections[1].title).toBe('2025 / 2026');
  });

  it('leaves Settings out while the language switch is shown (Settings only changes the language)', () => {
    const names = menu(true).flatMap((s) => s.items.map((i) => i.name));
    expect(names).not.toContain('Settings');
  });

  it('offers Settings when the switch is hidden, so the language can still be changed', () => {
    const names = menu(false).flatMap((s) => s.items.map((i) => i.name));
    expect(names).toContain('Settings');
  });
});

describe('activeMenuItem', () => {
  it('picks the entry whose marker the path contains', () => {
    expect(activeMenuItem(sections, '/2025/project-associates/3')).toBe('project-associate');
  });

  it('prefers the later entry when several match (school-years is not Users)', () => {
    expect(activeMenuItem(sections, '/2025/school-years')).toBe('school-year');
  });

  it('is undefined when nothing matches', () => {
    expect(activeMenuItem(sections, '/')).toBeUndefined();
  });
});
