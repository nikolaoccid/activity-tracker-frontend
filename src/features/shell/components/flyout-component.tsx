import styled from '@emotion/styled';
import { ComponentType } from 'react';
import { useTranslation } from 'react-i18next';

import { Sheet } from '../../../shared/ui/sheet.tsx';
import { PanelSubtitle, PanelTitle } from '../../../shared/ui/typography.tsx';
import { useSelectedSchoolYear } from '../../school-year';
const Column = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`;
interface FlyoutComponentProps {
  flyoutTitle: string;
  onHide: () => void;
  RenderComponent: ComponentType;
  flyoutWidth?: string;
}

export function FlyoutComponent({ flyoutWidth, flyoutTitle, onHide, RenderComponent }: FlyoutComponentProps) {
  const { data: schoolYear } = useSelectedSchoolYear();
  const { t } = useTranslation();
  return (
    <Sheet
      titleId="flyout-title"
      width={flyoutWidth && `max(${flyoutWidth}, 420px)`}
      onClose={onHide}
      header={
        <Column>
          <PanelTitle id="flyout-title">{flyoutTitle}</PanelTitle>
          <PanelSubtitle>
            {t('Academic year')}: {schoolYear?.startYear} / {schoolYear?.endYear}
          </PanelSubtitle>
        </Column>
      }
    >
      <RenderComponent />
    </Sheet>
  );
}
