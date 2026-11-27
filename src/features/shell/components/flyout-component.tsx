import styled from '@emotion/styled';
import { Flyout } from 'pivotal-ui/react/flyout';
import { ComponentType } from 'react';
import { useTranslation } from 'react-i18next';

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
    <Flyout
      show
      ariaLabelledBy="flyout-title"
      animationDuration={100}
      width={flyoutWidth && `min(100vw, max(${flyoutWidth}, 420px))`}
      header={
        <Column>
          <PanelTitle id="flyout-title">{flyoutTitle}</PanelTitle>
          <PanelSubtitle>
            {t('Academic year')}: {schoolYear?.startYear} / {schoolYear?.endYear}
          </PanelSubtitle>
        </Column>
      }
      onHide={onHide}
    >
      <RenderComponent />
    </Flyout>
  );
}
