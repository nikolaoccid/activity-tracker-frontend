import styled from '@emotion/styled';
import { ReactNode } from 'react';

import { Button, SecondaryButton } from '../../../../shared/ui/common-styles.ts';
import { colors } from '../../../../shared/ui/theme.ts';

const Bar = styled.div`
  position: sticky;
  bottom: 0;
  z-index: 5;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 10px 12px;
  margin-top: 12px;
  padding: 12px 0 calc(12px + var(--root-pad));
  background: ${colors.pageBg};
  border-top: 1px solid ${colors.borderSoft};
  button {
    flex: 1 1 140px;
    min-height: 48px;
    max-width: 260px;
  }
  button:only-child {
    margin-left: auto;
  }
`;

interface FooterProps {
  back: { label: string; onClick: () => void };
  /** `type="submit"` when the footer sits inside a form; otherwise give `onClick`. */
  next: { label: string; onClick?: () => void; beforeSubmit?: () => void; disabled?: boolean };
  extra?: ReactNode;
}

/** Back on the left, the primary action on the right; pinned to the bottom edge while the step scrolls. */
export function WizardFooter({ back, next, extra }: FooterProps) {
  return (
    <Bar>
      <SecondaryButton type="button" onClick={back.onClick}>
        {back.label}
      </SecondaryButton>
      {extra}
      <Button
        type={next.onClick ? 'button' : 'submit'}
        onClick={next.onClick ?? next.beforeSubmit}
        disabled={next.disabled}
      >
        {next.label}
      </Button>
    </Bar>
  );
}
