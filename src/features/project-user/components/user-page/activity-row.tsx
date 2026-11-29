import styled from '@emotion/styled';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { IoIosArrowDown } from 'react-icons/io';

import { StudentOnActivityDetailResponse, UserRequestResponse } from '../../../../shared/api';
import { buttonReset } from '../../../../shared/ui/button-reset.ts';
import { Pill } from '../../../../shared/ui/pill.tsx';
import { DeleteButton, EditButton } from '../../../../shared/ui/row-actions.tsx';
import { colors } from '../../../../shared/ui/theme.ts';
import { croatianDateFormat } from '../../../../shared/utils/croatian-date-format.ts';
import { formatPrice } from '../../../../shared/utils/format-price.ts';
import { RequestList } from '../request-list.tsx';

const Item = styled.li`
  border-bottom: 1px solid ${colors.border};
  &:last-of-type {
    border-bottom: 0;
  }
`;

const Head = styled.div`
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  gap: 4px 12px;
  padding: 14px 20px;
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

const Toggle = styled.button<{ open: boolean }>`
  ${buttonReset}
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-sizing: border-box;
  width: 100%;
  min-height: 44px;
  padding: 0 20px;
  font-size: 14px;
  font-weight: 600;
  color: ${colors.blue700};
  -webkit-text-fill-color: ${colors.blue700};
  background-color: ${colors.surfaceAlt};
  svg {
    transform: rotate(${({ open }) => (open ? '180deg' : '0deg')});
    transition: transform 0.2s;
  }
`;

const Requests = styled.div`
  padding: 4px 20px 16px;
  background-color: ${colors.surfaceAlt};
`;

const AddRequest = styled.button`
  margin-top: 8px;
`;

/** One activity the child attends: key facts, and its equipment requests folded underneath. */
export function ActivityRow({
  attendance,
  requests,
  onEdit,
  onRemove,
  onAddRequest,
  onEditRequest,
  onDeleteRequest,
}: {
  attendance: StudentOnActivityDetailResponse;
  requests: UserRequestResponse[];
  onEdit: () => void;
  onRemove: () => void;
  onAddRequest: () => void;
  onEditRequest: (id: number) => void;
  onDeleteRequest: (id: number) => void;
}) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(requests.length > 0);
  const active = attendance.activityStatus === 'active';
  return (
    <Item>
      <Head>
        <Name>
          {attendance.activity?.activityName}
          <Pill tone={active ? 'success' : 'danger'}>{active ? t('Active') : t('Inactive')}</Pill>
        </Name>
        <Meta>
          {attendance.activity?.projectAssociate?.clubName} ·{' '}
          {formatPrice(attendance.actualActivityCost, t('Free'), '€')} ·{' '}
          {croatianDateFormat(attendance.enrollmentDate ?? attendance.createdAt)}
        </Meta>
        <Side>
          <EditButton onClick={onEdit} />
          <DeleteButton onClick={onRemove} />
        </Side>
      </Head>
      <Toggle type="button" open={open} aria-expanded={open} onClick={() => setOpen(!open)}>
        {t('Equipment requests')} ({requests.length})
        <IoIosArrowDown aria-hidden />
      </Toggle>
      {open && (
        <Requests>
          {requests.length > 0 ? (
            <RequestList requests={requests} onEdit={onEditRequest} onDelete={onDeleteRequest} />
          ) : (
            <p>{t('No requests yet')}</p>
          )}
          {active && (
            <AddRequest type="button" onClick={onAddRequest}>
              {t('Add request')}
            </AddRequest>
          )}
        </Requests>
      )}
    </Item>
  );
}
