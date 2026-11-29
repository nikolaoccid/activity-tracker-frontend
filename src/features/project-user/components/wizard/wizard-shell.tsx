import styled from '@emotion/styled';
import { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

import { Stepper } from '../../../../shared/ui/stepper.tsx';
import { colors } from '../../../../shared/ui/theme.ts';
import { type StepId, stepIds, stepIndex } from '../../model/enrollment-steps.ts';
import { PageFrame } from '../page-frame.tsx';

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
    <PageFrame headerText={headerText}>
      <Stepper steps={stepIds.map((id) => labels[id])} current={stepIndex(step)} />
      <div>
        <Title>{title}</Title>
        <Lead>{lead}</Lead>
      </div>
      {children}
    </PageFrame>
  );
}
