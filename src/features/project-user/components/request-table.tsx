import { useTranslation } from 'react-i18next';
import { GoDotFill } from 'react-icons/go';
import { MdDelete } from 'react-icons/md';

import { UserRequestResponse } from '../../../shared/api';
import { IconButton } from '../../../shared/ui/icon-button.tsx';
import { HeaderData, Icon, Table, TableContainer, TableData, TableRow } from '../../../shared/ui/table.tsx';

const statusColor = (status: UserRequestResponse['userRequestStatus']) =>
  status === 'approved' ? 'green' : status === 'rejected' ? 'red' : 'yellow';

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
            <HeaderData>{t('Store Info')}</HeaderData>
            <HeaderData>{t('Description')}</HeaderData>
            <HeaderData>{t('Quantity')}</HeaderData>
            <HeaderData>{t('Cost Per Unit')}</HeaderData>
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
              <TableData centered label={t('Store Info')} onClick={() => onEdit(request.id)}>
                {request.userRequestStoreInfo}
              </TableData>
              <TableData centered label={t('Description')} onClick={() => onEdit(request.id)}>
                {request.userRequestDescription}
              </TableData>
              <TableData centered label={t('Quantity')} onClick={() => onEdit(request.id)}>
                {request.userRequestQuantity}
              </TableData>
              <TableData centered label={t('Cost Per Unit')} onClick={() => onEdit(request.id)}>
                {request.userRequestCostPerUnit}
              </TableData>
              <Icon>
                <IconButton
                  icon={MdDelete}
                  label={t('Delete')}
                  onClick={() => onDelete(request.id)}
                  style={{ margin: '10px' }}
                />
              </Icon>
            </TableRow>
          ))}
        </tbody>
      </Table>
    </TableContainer>
  );
}
