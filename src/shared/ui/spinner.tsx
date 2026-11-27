import { ComponentType } from 'react';

import { CenterContent, PageContainer as Container } from './common-styles.ts';

interface SpinnerProps {
  SpinnerComponent: ComponentType<{ color?: string }>;
  color: string;
}
export function Spinner({ SpinnerComponent, color }: SpinnerProps) {
  return (
    <Container>
      <CenterContent>
        <SpinnerComponent color={color} />
      </CenterContent>
    </Container>
  );
}
