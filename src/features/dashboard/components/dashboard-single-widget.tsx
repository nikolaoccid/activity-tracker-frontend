import styled from '@emotion/styled';
import { FaChartLine, FaUsers } from 'react-icons/fa';
import { MdOutlineSportsMartialArts, MdOutlineSportsSoccer, MdOutlineSsidChart } from 'react-icons/md';

import { colors, fontSize, media, radius, shadow } from '../../../shared/ui/theme.ts';

const Container = styled.div`
  display: flex;
  border-radius: ${radius.xl};
  align-items: flex-start;
  gap: 10px;
  flex-direction: column;
  background-color: ${colors.white};
  border: 1px solid ${colors.borderSoft};
  box-shadow: ${shadow.sm};
  padding: 20px;
  ${media.tablet} {
    width: 100%;
    max-width: 300px;
    box-sizing: border-box;
  }
`;
const Title = styled.span`
  font-family: Axiforma;
  font-weight: 500;
  font-size: ${fontSize.sm};
  color: ${colors.textSlate};
  white-space: nowrap;
`;
const Value = styled.span`
  font-family: Axiforma;
  font-weight: bold;
  font-size: ${fontSize.xl};
  color: ${colors.textStrong};
`;
const IconCircle = styled.div<{ backgroundColor: string }>`
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: ${(props) => props.backgroundColor};
  border-radius: ${radius.md};
  width: 40px;
  height: 40px;
`;
const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
`;

const widgetType = {
  Users: {
    icon: FaUsers,
    backgroundColor: colors.blue100,
  },
  Associate: { icon: MdOutlineSportsSoccer, backgroundColor: colors.widgetGreen },
  Activity: { icon: MdOutlineSportsMartialArts, backgroundColor: colors.widgetPink },
  Value: { icon: FaChartLine, backgroundColor: colors.widgetYellow },
  Value2: { icon: MdOutlineSsidChart, backgroundColor: colors.widgetCyan },
};
export function DashboardSingleWidget({
  type,
  title,
  value,
  euro = false,
}: {
  type: 'Users' | 'Associate' | 'Activity' | 'Value' | 'Value2';
  title: string;
  value: number;
  euro?: boolean;
}) {
  const Icon = widgetType[type].icon;
  return (
    <Container>
      <IconCircle backgroundColor={widgetType[type].backgroundColor}>
        <Icon color={colors.navy900} size={20} />
      </IconCircle>

      <Content>
        <Title>{title}</Title>
        <Value>
          {value} {euro ? '€' : undefined}
        </Value>
      </Content>
    </Container>
  );
}
