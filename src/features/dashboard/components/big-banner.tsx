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
  font-size: 22px;
  width: 60%;
`;
const Counter = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 45%;
  font-size: 45px;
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
