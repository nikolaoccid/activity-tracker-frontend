import styled from '@emotion/styled';
import { useTranslation } from 'react-i18next';

import { ActivityDetailResponse } from '../../../../shared/api';
import { Input } from '../../../../shared/ui/form-fields.tsx';
import { colors, radius } from '../../../../shared/ui/theme.ts';
import { formatPrice } from '../../../../shared/utils/format-price.ts';

const List = styled.ul`
  margin: 0;
  padding: 0;
  list-style: none;
`;

const Row = styled.li<{ checked: boolean }>`
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 4px 14px;
  padding: 14px 20px;
  border-bottom: 1px solid ${colors.border};
  background-color: ${({ checked }) => (checked ? colors.blue50 : 'transparent')};
  &:last-of-type {
    border-bottom: 0;
  }
`;

const Check = styled.input`
  width: 22px;
  height: 22px;
  min-height: 0;
  padding: 0;
  accent-color: ${colors.blue600};
`;

const Name = styled.label`
  display: flex;
  flex-direction: column;
  gap: 2px;
  cursor: pointer;
  font-size: 16px;
  color: ${colors.navy950};
  small {
    font-size: 13px !important;
    color: ${colors.textSlate};
  }
`;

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
  onPrice: (id: number, price: number) => void;
}) {
  const { t } = useTranslation();
  return (
    <List>
      {activities.map((activity) => {
        const choice = chosen[activity.id];
        const id = `activity-${activity.id}`;
        return (
          <Row key={activity.id} checked={choice !== undefined}>
            <Check id={id} type="checkbox" checked={choice !== undefined} onChange={() => onToggle(activity.id)} />
            <Name htmlFor={id}>
              {activity.activityName}
              <small>{activity.projectAssociate.clubName}</small>
            </Name>
            <Price>{formatPrice(activity.activityPrice, t('Free'), '€')}</Price>
            {choice && (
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
          </Row>
        );
      })}
    </List>
  );
}
