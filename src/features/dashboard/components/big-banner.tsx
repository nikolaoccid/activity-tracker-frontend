import styled from '@emotion/styled';

import { colors, radius } from '../../../shared/ui/theme.ts';

const Container = styled.div`
  display: flex;
  flex-direction: row;
  width: 350px;
  max-width: 100%;
  box-sizing: border-box;

  background-color: ${colors.orange};
  padding: 5px 10px;
  border-radius: ${radius.md};
  color: ${colors.navy600};
  font-weight: bold;
`;
const Text = styled.div`
  flex: 1 1 auto;
  min-width: 0;
  font-size: 22px;
`;
/** The amount and its currency sign never break apart: the label gives way instead. */
const Counter = styled.div`
  display: flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: flex-end;
  padding-left: 10px;
  white-space: nowrap;
  font-size: clamp(30px, 9vw, 45px);
`;
export const BigBanner = ({ text, count, euro = false }: { text: string; count?: number; euro?: boolean }) => {
  return (
    <Container>
      <Text>{text.toUpperCase()}</Text>
      <Counter>
        {count}
        {euro ? ' €' : ''}
      </Counter>
    </Container>
  );
};
