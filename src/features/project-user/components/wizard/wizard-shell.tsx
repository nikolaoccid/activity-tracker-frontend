import styled from '@emotion/styled';
import { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

import { Stepper } from '../../../../shared/ui/stepper.tsx';
import { colors, media } from '../../../../shared/ui/theme.ts';
import { MOBILE_BAR_HEIGHT } from '../../../shell';
import { type StepId, stepIds, stepIndex } from '../../model/enrollment-steps.ts';
import { PageFrame } from '../page-frame.tsx';

/** Progress stays in view while the step scrolls; on phones it sits right under the navigation bar. */
const StickyProgress = styled.div`
  position: sticky;
  top: 0;
  z-index: 20;
  margin: 0 -28px;
  padding: 12px 28px 10px;
  background: ${colors.pageBg};
  border-bottom: 1px solid ${colors.borderSoft};
  ${media.phone} {
    margin: 0 -16px;
    padding: 8px 16px;
  }
  ${media.compactNav} {
    top: calc(${MOBILE_BAR_HEIGHT}px + env(safe-area-inset-top));
  }
`;

const Who = styled.p`
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  color: ${colors.textSlate};
`;

const Title = styled.h2`
  margin: 8px 0 0;
  font-family: Axiforma;
  font-size: 24px;
  letter-spacing: -0.01em;
  color: ${colors.navy950};
`;

const Lead = styled.p`
  margin: 0;
  color: ${colors.textSlate};
`;

/** Frame of one wizard step: progress, a plain-language title and what the step is for, then the step itself. */
export function WizardShell({
  step,
  headerText,
  title,
  lead,
  children,
}: {
  step: StepId;
  headerText: string;
  title: string;
  lead: string;
  children: ReactNode;
}) {
  const { t } = useTranslation();
  const labels: Record<StepId, string> = {
    details: t('Child and guardian'),
    enroll: t('School year'),
    activities: t('Activities'),
    requests: t('Requests'),
  };
  return (
    <PageFrame headerText={headerText} bare>
      <StickyProgress>
        <Stepper steps={stepIds.map((id) => labels[id])} current={stepIndex(step)} />
      </StickyProgress>
      <div>
        <Who>{headerText}</Who>
        <Title>{title}</Title>
        <Lead>{lead}</Lead>
      </div>
      {children}
    </PageFrame>
  );
}
