import styled from '@emotion/styled';
import { useTranslation } from 'react-i18next';

import { UserRequestResponse } from '../../../shared/api';
import { Pill } from '../../../shared/ui/pill.tsx';
import { DeleteButton, EditButton } from '../../../shared/ui/row-actions.tsx';
import { colors } from '../../../shared/ui/theme.ts';
import { formatPrice } from '../../../shared/utils/format-price.ts';

const List = styled.ul`
  margin: 0;
  padding: 0;
  list-style: none;
`;

const Row = styled.li`
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  gap: 4px 12px;
  padding: 12px 0;
  border-bottom: 1px solid ${colors.border};
  &:last-of-type {
    border-bottom: 0;
  }
`;

const Title = styled.span`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 10px;
  font-weight: 600;
  color: ${colors.navy950};
`;

const Meta = styled.span`
  grid-column: 1 / -1;
  font-size: 14px;
  color: ${colors.textSlate};
`;

const Side = styled.div`
  grid-column: 2;
  grid-row: 1;
  display: flex;
  align-items: center;
  gap: 4px;
`;

const tone = (status: UserRequestResponse['userRequestStatus']) =>
  status === 'approved' ? 'success' : status === 'rejected' ? 'danger' : 'neutral';

/** The purchase requests of one activity: what, how many, where from, and its status. */
export function RequestList({
  requests,
  onEdit,
  onDelete,
}: {
  requests: UserRequestResponse[];
  onEdit?: (id: number) => void;
  onDelete: (id: number) => void;
}) {
  const { t } = useTranslation();
  const label = { approved: t('Approved'), pending: t('Pending'), rejected: t('Rejected') };
  return (
    <List>
      {requests.map((request) => (
        <Row key={request.id}>
          <Title>
            {request.userRequestTitle}
            <Pill tone={tone(request.userRequestStatus)}>{label[request.userRequestStatus]}</Pill>
          </Title>
          <Meta>
            {request.userRequestQuantity} × {formatPrice(request.userRequestCostPerUnit, t('Free'), '€')}
            {request.userRequestStoreInfo ? ` · ${request.userRequestStoreInfo}` : ''}
          </Meta>
          <Side>
            {onEdit && <EditButton onClick={() => onEdit(request.id)} />}
            <DeleteButton onClick={() => onDelete(request.id)} />
          </Side>
        </Row>
      ))}
    </List>
  );
}
