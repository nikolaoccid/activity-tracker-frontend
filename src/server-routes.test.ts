import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { describe, expect, it } from 'vitest';

import { appRoutes } from './app/routes.tsx';

const nginxConf = readFileSync(join(process.cwd(), 'nginx.conf'), 'utf8');
const securityHeaders = readFileSync(join(process.cwd(), 'security-headers.conf'), 'utf8');
const appScreens = new RegExp(
  nginxConf.match(/location ~ (\^\/\(login\S+) \{/)?.[1] ?? 'app screen location is missing',
);
const asVisited = (path: string) => path.replace(':startYear', '2025').replace(/:\w+/g, '3f2a9c1e-7b');

describe('paths nginx answers with the app', () => {
  it('covers every route of the app except the landing page', () => {
    const unserved = appRoutes
      .map((route) => asVisited(route.path))
      .filter((path) => path !== '/' && !appScreens.test(path));
    expect(unserved).toEqual([]);
  });

  it('leaves unknown addresses to the 404 answer', () => {
    for (const path of ['/nope', '/.env', '/wp-login.php', '/2025/nope', '/login.php', '/2025']) {
      expect(appScreens.test(path), path).toBe(false);
    }
  });

  it('sends the security headers from every location that sets headers of its own', () => {
    const locations = nginxConf.split(/\n {2}location /).slice(1);
    const withoutThem = locations.filter(
      (block) => block.includes('add_header') && !block.includes('include /etc/nginx/security-headers.conf;'),
    );
    expect(withoutThem.map((block) => block.split('\n')[0])).toEqual([]);
    for (const header of [
      'Strict-Transport-Security',
      'X-Content-Type-Options',
      'X-Frame-Options',
      'Content-Security-Policy',
    ]) {
      expect(securityHeaders).toContain(`add_header ${header} `);
    }
  });

  it('answers unknown addresses with status 404', () => {
    expect(nginxConf).toContain('error_page 404 /index.html;');
    expect(nginxConf).not.toMatch(/try_files \$uri \/index\.html;/);
  });
});
