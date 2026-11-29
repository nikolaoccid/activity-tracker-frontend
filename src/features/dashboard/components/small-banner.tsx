import styled from '@emotion/styled';

import { colors, radius } from '../../../shared/ui/theme.ts';

const Container = styled.div`
  display: flex;
  flex-direction: row;

  background-color: ${colors.orange};
  padding: 5px 10px;
  border-radius: ${radius.md};
  color: ${colors.navy600};
  font-weight: bold;
`;
const Text = styled.div`
  flex: 1 1 auto;
  min-width: 0;
`;
const Counter = styled.div`
  display: flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: flex-end;
  padding-left: 10px;
  white-space: nowrap;
  font-size: 30px;
`;
export const SmallBanner = ({ text, count }: { text: string; count?: number }) => {
  return (
    <Container>
      <Text>{text.toUpperCase()}</Text>
      <Counter> {count}</Counter>
    </Container>
  );
};
