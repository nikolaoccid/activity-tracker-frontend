import styled from '@emotion/styled';
import { useTranslation } from 'react-i18next';

import { colors, radius } from './theme.ts';

const Container = styled.div<{ status: StatusValue }>`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  width: fit-content;
  border-radius: 999px;
  padding: 2px 10px;
  min-height: 24px;
  background-color: ${(props) =>
    props.status === 'active' ? colors.successSoft : props.status === 'pending' ? colors.slateSoft : colors.dangerSoft};
  color: ${(props) =>
    props.status === 'active' ? colors.successText : props.status === 'pending' ? colors.slateText : colors.dangerText};
  &::before {
    content: '';
    width: 6px;
    height: 6px;
    border-radius: ${radius.round};
    background-color: currentColor;
  }
`;
const Text = styled.span`
  font-family: Axiforma;
  font-weight: 600;
  font-size: 11px;
  letter-spacing: 0.04em;
  color: inherit;
`;
export type StatusValue = 'active' | 'pending' | 'inactive';
export const Status = ({ status }: { status: StatusValue }) => {
  const { t } = useTranslation();
  return (
    <Container status={status}>
      <Text>
        {status === 'active'
          ? t('Active').toUpperCase()
          : status === 'pending'
          ? t('Pending').toUpperCase()
          : t('Inactive').toUpperCase()}
      </Text>
    </Container>
  );
};
