import styled from '@emotion/styled';
import { ReactNode } from 'react';

import { SchoolYearPage } from '../../../shared/api';
import { media, space } from '../../../shared/ui/theme.ts';
import { ChooserWidget } from './chooser-widget.tsx';

const Content = styled.div`
  display: flex;
  flex-wrap: wrap;
  flex-direction: column;
  gap: 15px;
  width: 60%;
  padding-left: 14px;
  ${media.tablet} {
    width: 70%;
  }
  ${media.phone} {
    box-sizing: border-box;
    width: 100%;
    padding: 0 ${space.md};
  }
`;
const InnerContent = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 25px;
  box-sizing: border-box;
  width: 100%;
  padding: 20px;

  ${media.phone} {
    gap: 10px;
  }

  ${media.phone} {
    flex-direction: column;
    align-items: center;
  }
`;
const Center = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
  gap: 25px;
`;

interface ComponentContentProps {
  header: ReactNode;
  schoolYears: SchoolYearPage;
}
export function ComponentContent({ header, schoolYears }: ComponentContentProps) {
  return (
    <Content>
      <Center>
        {header}
        <InnerContent>
          {schoolYears.items.map((item, index) => (
            <div key={item.id}>
              <ChooserWidget item={item} index={index} />
            </div>
          ))}
        </InnerContent>
      </Center>
    </Content>
  );
}
