// pivotal-ui ships no type declarations; this covers the one component the app uses.
declare module 'pivotal-ui/react/flyout' {
  import { ComponentType, ReactNode } from 'react';

  export const Flyout: ComponentType<{
    show?: boolean;
    ariaLabelledBy?: string;
    animationDuration?: number;
    width?: string;
    header?: ReactNode;
    onHide?: () => void;
    children?: ReactNode;
  }>;
}
