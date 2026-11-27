import styled from '@emotion/styled';
import { useTranslation } from 'react-i18next';

import { UserBadge } from '../../auth';
import { useSelectedSchoolYear } from '../../school-year';

const Container = styled.header`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  min-height: 65px;
  padding: 12px 25px;
  gap: 12px;
  box-shadow: 0 1px 5px -1px gray;
  border-top-right-radius: 15px;
  font-family: Axiforma;
  @media (max-width: 600px) {
    padding: 10px 16px;
  }
`;
const HeaderText = styled.h1`
  margin: 0;
  font-weight: bold;
  font-size: 24px;
  @media (max-width: 600px) {
    font-size: 20px;
  }
`;
const HeaderSubtext = styled.span`
  font-style: normal;
  font-size: 12px;
  color: #606060;
`;
const Column = styled.div`
  display: flex;
  flex-direction: column;
`;

export function DashboardHeader({ text, showSubtext = true }: { text: string; showSubtext?: boolean }) {
  const { t } = useTranslation();
  const { data: schoolYear } = useSelectedSchoolYear();
  return (
    <Container>
      <Column>
        <HeaderText>{text}</HeaderText>
        {showSubtext && (
          <HeaderSubtext>
            {t('Academic year')}: {schoolYear?.startYear} / {schoolYear?.endYear}
          </HeaderSubtext>
        )}
      </Column>
      <UserBadge />
    </Container>
  );
}
