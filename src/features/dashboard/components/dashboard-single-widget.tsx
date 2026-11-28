import styled from '@emotion/styled';
import { FaChartLine, FaUsers } from 'react-icons/fa';
import { MdOutlineSportsMartialArts, MdOutlineSportsSoccer, MdOutlineSsidChart } from 'react-icons/md';

import { colors, fontSize, media, radius } from '../../../shared/ui/theme.ts';

const Container = styled.div<{ backgroundColor: string }>`
  display: flex;
  border-radius: ${radius.xl};
  align-items: flex-start;
  gap: 10px;
  flex-direction: column;
  background-color: ${(props) => props.backgroundColor};
  padding: 20px;
  ${media.tablet} {
    width: 100%;
    max-width: 300px;
    box-sizing: border-box;
  }
`;
const Title = styled.span`
  font-family: Axiforma;
  font-weight: 400;
  font-size: ${fontSize.sm};
  color: ${colors.textDark};
  white-space: nowrap;
`;
const Value = styled.span`
  font-family: Axiforma;
  font-weight: bold;
  font-size: ${fontSize.xl};
  color: ${colors.textStrong};
`;
const IconCircle = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: ${colors.black};
  border-radius: ${radius.round};
  width: 30px;
  height: 30px;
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
    <Container backgroundColor={widgetType[type].backgroundColor}>
      <IconCircle>
        <Icon color={colors.white} size={20} />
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
