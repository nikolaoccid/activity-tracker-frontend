import styled from '@emotion/styled';
import { useTranslation } from 'react-i18next';

import { ActivityDetailResponse } from '../../../../shared/api';
import { Input } from '../../../../shared/ui/form-fields.tsx';
import { colors, radius } from '../../../../shared/ui/theme.ts';
import { formatPrice } from '../../../../shared/utils/format-price.ts';
import { PickCheck, PickList, PickName, PickRow } from './pick-list.tsx';

const PriceInput = styled(Input)`
  width: 120px;
  min-height: 40px;
  border-radius: ${radius.md};
`;

const Price = styled.span`
  font-size: 14px;
  font-weight: 600;
  color: ${colors.textSlate};
`;

const Actual = styled.div`
  grid-column: 2 / span 2;
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
`;

export interface Choice {
  actualPrice: number;
}

/** One checkbox row per activity; a ticked row asks what the child actually pays. */
export function ActivityPicker({
  activities,
  chosen,
  onToggle,
  onPrice,
}: {
  activities: ActivityDetailResponse[];
  chosen: Record<number, Choice>;
  onToggle: (id: number) => void;
  /** When given, a ticked row also asks what the child pays (the re-enrolment page); the wizard asks in a later stage. */
  onPrice?: (id: number, price: number) => void;
}) {
  const { t } = useTranslation();
  return (
    <PickList>
      {activities.map((activity) => {
        const choice = chosen[activity.id];
        const id = `activity-${activity.id}`;
        return (
          <PickRow key={activity.id} checked={choice !== undefined}>
            <PickCheck id={id} type="checkbox" checked={choice !== undefined} onChange={() => onToggle(activity.id)} />
            <PickName htmlFor={id}>
              {activity.activityName}
              <small>{activity.projectAssociate.clubName}</small>
            </PickName>
            <Price>{formatPrice(activity.activityPrice, t('Free'), '€')}</Price>
            {choice && onPrice && (
              <Actual>
                <label htmlFor={`${id}-price`}>{t('Actual activity price (EUR)')}</label>
                <PriceInput
                  id={`${id}-price`}
                  type="number"
                  min={0}
                  value={choice.actualPrice}
                  onChange={(event) => onPrice(activity.id, Number(event.target.value) || 0)}
                />
              </Actual>
            )}
          </PickRow>
        );
      })}
    </PickList>
  );
}
