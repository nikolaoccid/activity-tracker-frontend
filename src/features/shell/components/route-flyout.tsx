import { ComponentType } from 'react';
import { matchPath, Params, useLocation, useNavigate } from 'react-router-dom';

import { FlyoutComponent } from './flyout-component.tsx';

export interface FlyoutRoute {
  /** react-router path pattern; the first pattern that matches the current URL wins. */
  pattern: string;
  title: string;
  Component: ComponentType;
  width?: string;
  /** Where closing goes, as a URL built from the matched params. Default: one step back in history. */
  closeTo?: (params: Params) => string;
}

/** Shows the flyout whose `pattern` matches the current URL, if any. List screens use it to host their detail/edit forms. */
export function RouteFlyout({ routes }: { routes: FlyoutRoute[] }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  for (const { pattern, title, Component, width, closeTo } of routes) {
    const match = matchPath({ path: pattern, end: true }, pathname);
    if (match) {
      return (
        <FlyoutComponent
          flyoutTitle={title}
          flyoutWidth={width}
          RenderComponent={Component}
          onHide={() => (closeTo ? navigate(closeTo(match.params)) : navigate(-1))}
        />
      );
    }
  }
  return null;
}
