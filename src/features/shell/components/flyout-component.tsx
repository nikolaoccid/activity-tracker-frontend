import styled from '@emotion/styled';
import { Flyout } from 'pivotal-ui/react/flyout';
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
  RenderComponent: any;
  flyoutWidth?: string;
  showFlyout?: boolean;
}

export function FlyoutComponent({
  flyoutWidth,
  flyoutTitle,
  onHide,
  RenderComponent,
  showFlyout = true,
}: FlyoutComponentProps) {
  const { data: schoolYear } = useSelectedSchoolYear();
  const { t } = useTranslation();
  return (
    <Flyout
      show={showFlyout}
      animationDuration={100}
      width={flyoutWidth}
      header={
        <Column>
          <PanelTitle>{flyoutTitle}</PanelTitle>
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
