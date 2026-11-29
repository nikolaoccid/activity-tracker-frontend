import { useTranslation } from 'react-i18next';
import { GoDotFill } from 'react-icons/go';

import { UserRequestResponse } from '../../../shared/api';
import { DeleteButton } from '../../../shared/ui/row-actions.tsx';
import { HeaderData, Icon, Table, TableContainer, TableData, TableRow } from '../../../shared/ui/table.tsx';
import { colors } from '../../../shared/ui/theme.ts';

const statusColor = (status: UserRequestResponse['userRequestStatus']) =>
  status === 'approved' ? colors.dotGreen : status === 'rejected' ? colors.dotRed : colors.dotYellow;

interface RequestTableProps {
  requests: UserRequestResponse[];
  onEdit: (requestId: number) => void;
  onDelete: (requestId: number) => void;
}

/** Purchase requests of one activity; a card per request on phones. */
export function RequestTable({ requests, onEdit, onDelete }: RequestTableProps) {
  const { t } = useTranslation();
  return (
    <TableContainer padded>
      <Table stackOnMobile>
        <thead>
          <TableRow>
            <td />
            <HeaderData>{t('Title')}</HeaderData>
            <HeaderData>{t('Store info')}</HeaderData>
            <HeaderData>{t('Description')}</HeaderData>
            <HeaderData>{t('Quantity')}</HeaderData>
            <HeaderData>{t('Cost per unit')}</HeaderData>
          </TableRow>
        </thead>
        <tbody>
          {requests.map((request) => (
            <TableRow clickable key={request.id}>
              <Icon onClick={() => onEdit(request.id)}>
                <GoDotFill size={18} color={statusColor(request.userRequestStatus)} />
              </Icon>
              <TableData centered onClick={() => onEdit(request.id)}>
                {request.userRequestTitle}
              </TableData>
              <TableData centered label={t('Store info')} onClick={() => onEdit(request.id)}>
                {request.userRequestStoreInfo}
              </TableData>
              <TableData centered label={t('Description')} onClick={() => onEdit(request.id)}>
                {request.userRequestDescription}
              </TableData>
              <TableData centered label={t('Quantity')} onClick={() => onEdit(request.id)}>
                {request.userRequestQuantity}
              </TableData>
              <TableData centered label={t('Cost per unit')} onClick={() => onEdit(request.id)}>
                {request.userRequestCostPerUnit}
              </TableData>
              <Icon>
                <DeleteButton onClick={() => onDelete(request.id)} style={{ margin: '10px' }} />
              </Icon>
            </TableRow>
          ))}
        </tbody>
      </Table>
    </TableContainer>
  );
}
