import styled from '@emotion/styled';

import { Button, SecondaryButton } from '../../../../shared/ui/common-styles.ts';
import { colors } from '../../../../shared/ui/theme.ts';

const Bar = styled.div`
  position: sticky;
  bottom: var(--root-pad);
  z-index: 5;
  display: flex;
  gap: 12px;
  margin-top: auto;
  padding: 10px 0;
  box-shadow: 0 -8px 14px -10px rgba(16, 24, 40, 0.3);
  background: ${colors.pageBg};
  border-top: 1px solid ${colors.borderSoft};
  button {
    min-height: 48px;
  }
  button:first-of-type {
    flex: 0 1 120px;
  }
  button:last-of-type {
    flex: 1;
  }
  button:only-child {
    flex: 1;
  }
`;

interface FooterProps {
  back: { label: string; onClick: () => void };
  /** `type="submit"` when the footer sits inside a form; otherwise give `onClick`. */
  next: { label: string; onClick?: () => void; beforeSubmit?: () => void; disabled?: boolean };
}

/** Back on the left, the primary action on the right; pinned to the bottom edge while the step scrolls. */
export function WizardFooter({ back, next }: FooterProps) {
  return (
    <Bar>
      <SecondaryButton type="button" onClick={back.onClick}>
        {back.label}
      </SecondaryButton>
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
