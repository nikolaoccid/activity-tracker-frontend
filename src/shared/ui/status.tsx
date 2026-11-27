import styled from '@emotion/styled';
import { useTranslation } from 'react-i18next';

import { colors, fontSize, radius } from './theme.ts';

const Container = styled.div<{ status: StatusValue }>`
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: ${radius.md};
  padding: 0px 5px;
  min-height: 22px;
  background-color: ${(props) =>
    props.status === 'active' ? colors.success : props.status === 'pending' ? colors.slateBlue : colors.danger};
`;
const Text = styled.span`
  font-family: Axiforma;
  font-weight: bold;
  font-size: ${fontSize.xs};
  color: ${colors.white};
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
