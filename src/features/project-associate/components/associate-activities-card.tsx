import styled from '@emotion/styled';
import { useTranslation } from 'react-i18next';

import { AssociateActivityResponse } from '../../../shared/api';
import { Card, CardBody, CardHeader } from '../../../shared/ui/card.tsx';
import { Button } from '../../../shared/ui/common-styles.ts';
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
  padding: 14px 20px;
  border-bottom: 1px solid ${colors.border};
  &:last-of-type {
    border-bottom: 0;
  }
`;

const Name = styled.span`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 10px;
  font-size: 16px;
  font-weight: 600;
  color: ${colors.navy950};
`;

const Price = styled.span`
  grid-column: 1;
  font-size: 14px;
  color: ${colors.textSlate};
`;

const Side = styled.div`
  grid-column: 2;
  grid-row: 1 / span 2;
  display: flex;
  align-items: center;
  gap: 4px;
`;

const tone = (status: AssociateActivityResponse['activityStatus']) =>
  status === 'active' ? 'success' : status === 'inactive' ? 'danger' : 'neutral';

/** The club's activities in the selected school year: name, status, price, with edit and delete. */
export function AssociateActivitiesCard({
  activities,
  canAdd,
  onAdd,
  onEdit,
  onDelete,
}: {
  activities: AssociateActivityResponse[];
  /** An inactive club takes no new activities. */
  canAdd: boolean;
  onAdd: () => void;
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
}) {
  const { t } = useTranslation();
  const label: Record<string, string> = { active: t('Active'), inactive: t('Inactive'), pending: t('Pending') };
  return (
    <Card>
      <CardHeader>
        <h2>
          {t('Activities')} ({activities.length})
        </h2>
        <Button type="button" onClick={onAdd} disabled={!canAdd}>
          {t('Add activity')}
        </Button>
      </CardHeader>
      {activities.length > 0 ? (
        <List>
          {activities.map((activity) => (
            <Row key={activity.id}>
              <Name>
                {activity.activityName}
                <Pill tone={tone(activity.activityStatus)}>{label[activity.activityStatus]}</Pill>
              </Name>
              <Price>{formatPrice(activity.activityPrice, t('Free'), '€')}</Price>
              <Side>
                <EditButton onClick={() => onEdit(activity.id)} />
                <DeleteButton onClick={() => onDelete(activity.id)} />
              </Side>
            </Row>
          ))}
        </List>
      ) : (
        <CardBody>{t('No activities yet')}</CardBody>
      )}
    </Card>
  );
}
