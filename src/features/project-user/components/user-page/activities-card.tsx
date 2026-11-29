import styled from '@emotion/styled';
import { useTranslation } from 'react-i18next';

import { StudentOnActivityDetailResponse, UserRequestResponse } from '../../../../shared/api';
import { Card, CardBody, CardHeader } from '../../../../shared/ui/card.tsx';
import { Button } from '../../../../shared/ui/common-styles.ts';
import { ActivityRow } from './activity-row.tsx';

const List = styled.ul`
  margin: 0;
  padding: 0;
  list-style: none;
`;

interface ActivitiesCardProps {
  attendances: StudentOnActivityDetailResponse[] | undefined;
  requests: UserRequestResponse[];
  /** Activities can only be added while the child is enrolled on the school year. */
  canAdd: boolean;
  onAdd: () => void;
  onEdit: (attendanceId: number) => void;
  onRemove: (attendanceId: number) => void;
  onAddRequest: (attendanceId: number) => void;
  onEditRequest: (attendanceId: number, requestId: number) => void;
  onDeleteRequest: (requestId: number) => void;
}

/** Steps 3 and 4 of the flow as one card: each activity with its equipment requests inside it. */
export function ActivitiesCard(props: ActivitiesCardProps) {
  const { t } = useTranslation();
  const { attendances } = props;
  return (
    <Card>
      <CardHeader>
        <h2>
          {t('Activities')} ({attendances?.length ?? 0})
        </h2>
        <Button type="button" onClick={props.onAdd} disabled={!props.canAdd}>
          {t('Add activity')}
        </Button>
      </CardHeader>
      {attendances && attendances.length > 0 ? (
        <List>
          {attendances.map((attendance) => (
            <ActivityRow
              key={attendance.id}
              attendance={attendance}
              requests={props.requests.filter((request) => request.studentOnActivityId === attendance.id)}
              onEdit={() => props.onEdit(attendance.id)}
              onRemove={() => props.onRemove(attendance.id)}
              onAddRequest={() => props.onAddRequest(attendance.id)}
              onEditRequest={(requestId) => props.onEditRequest(attendance.id, requestId)}
              onDeleteRequest={props.onDeleteRequest}
            />
          ))}
        </List>
      ) : (
        <CardBody>{props.canAdd ? t('No activities yet') : t('Enrol the child on the school year first.')}</CardBody>
      )}
    </Card>
  );
}
