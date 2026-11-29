import styled from '@emotion/styled';
import { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { MdArrowBack } from 'react-icons/md';
import { Link } from 'react-router-dom';

import { SecondaryButton } from '../../../shared/ui/common-styles.ts';
import { colors } from '../../../shared/ui/theme.ts';

const Back = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  width: fit-content;
  font-size: 14px;
  font-weight: 500;
  color: ${colors.textSlate};
`;

const Top = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
`;

const Name = styled.h2`
  margin: 0;
  font-family: Axiforma;
  font-size: 28px;
  letter-spacing: -0.01em;
  color: ${colors.navy950};
`;

const Sub = styled.p`
  margin: 4px 0 0;
  color: ${colors.textSlate};
`;

/** Top of a record's page: a way back, its name, a status badge and the one edit button. Users and associates share it. */
export function ProfileHeading({
  backTo,
  backLabel,
  title,
  subtitle,
  status,
  onEdit,
}: {
  backTo: string;
  backLabel: string;
  title: string;
  subtitle?: ReactNode;
  /** Optional badge for a status of the record itself (a club is active or not). */
  status?: ReactNode;
  onEdit: () => void;
}) {
  const { t } = useTranslation();
  return (
    <>
      <Back to={backTo}>
        <MdArrowBack aria-hidden /> {backLabel}
      </Back>
      <Top>
        <div>
          <Name>{title}</Name>
          {subtitle && <Sub>{subtitle}</Sub>}
        </div>
        <Top>
          {status}
          <SecondaryButton type="button" onClick={onEdit}>
            {t('Edit details')}
          </SecondaryButton>
        </Top>
      </Top>
    </>
  );
}
