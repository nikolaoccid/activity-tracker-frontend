import styled from '@emotion/styled';
import { useTranslation } from 'react-i18next';

import { ActivityDetailResponse } from '../../../../shared/api';
import { Input } from '../../../../shared/ui/form-fields.tsx';
import { colors } from '../../../../shared/ui/theme.ts';
import { formatPrice } from '../../../../shared/utils/format-price.ts';
import { type Choice } from './activity-picker.tsx';

const List = styled.ul`
  margin: 0;
  padding: 0;
  list-style: none;
`;

const Row = styled.li`
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  gap: 4px 16px;
  padding: 14px 20px;
  border-bottom: 1px solid ${colors.border};
  &:last-of-type {
    border-bottom: 0;
  }
  label {
    font-weight: 600;
    color: ${colors.navy950};
  }
  small {
    grid-column: 1;
    font-size: 13px !important;
    color: ${colors.textSlate};
  }
`;

const Amount = styled(Input)`
  grid-column: 2;
  grid-row: 1 / span 2;
  width: 120px;
  min-height: 44px;
`;

/** The ticked activities again, each with the amount the child actually pays (the full price is shown for reference). */
export function ChosenActivities({
  activities,
  chosen,
  onPrice,
}: {
  activities: ActivityDetailResponse[];
  chosen: Record<number, Choice>;
  onPrice: (id: number, price: number) => void;
}) {
  const { t } = useTranslation();
  return (
    <List>
      {activities
        .filter((activity) => activity.id in chosen)
        .map((activity) => (
          <Row key={activity.id}>
            <label htmlFor={`price-${activity.id}`}>{activity.activityName}</label>
            <Amount
              id={`price-${activity.id}`}
              type="number"
              min={0}
              aria-label={`${activity.activityName}: ${t('Actual activity price (EUR)')}`}
              value={chosen[activity.id].actualPrice}
              onChange={(event) => onPrice(activity.id, Number(event.target.value) || 0)}
            />
            <small>
              {activity.projectAssociate.clubName} · {t('Full activity price')}:{' '}
              {formatPrice(activity.activityPrice, t('Free'), '€')}
            </small>
          </Row>
        ))}
    </List>
  );
}
