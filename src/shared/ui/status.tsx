import styled from '@emotion/styled';
import { useTranslation } from 'react-i18next';

const Container = styled.div<{ status: StatusValue }>`
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 5px;
  padding: 0px 5px;
  min-height: 22px;
  background-color: ${(props) =>
    props.status === 'active' ? '#2e7d32' : props.status === 'pending' ? '#3e5c74' : '#c62828'};
`;
const Text = styled.span`
  font-family: Axiforma;
  font-weight: bold;
  font-size: 12px;
  color: white;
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
