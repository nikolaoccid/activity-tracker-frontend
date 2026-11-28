import styled from '@emotion/styled';
import { ChangeEvent, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { GridLoader } from 'react-spinners';

import { Button, CenterContent, FlexRowContainer, Select } from '../../../shared/ui/common-styles.ts';
import { HalfScreenHero } from '../../../shared/ui/half-screen-hero.tsx';
import { HeaderTextWithSubtext } from '../../../shared/ui/header-text-with-subtext.tsx';
import { Spinner } from '../../../shared/ui/spinner.tsx';
import { colors, media, space } from '../../../shared/ui/theme.ts';
import { useCreateSchoolYear } from '../hooks/use-create-school-year.ts';
import { useSchoolYears } from '../hooks/use-school-years.ts';
import { generateSchoolYears } from '../model/generate-school-years.ts';

const ErrorMessage = styled.p`
  color: ${colors.red};
  margin-top: 0.1rem;
`;
const Content = styled(CenterContent)<{ hideHero: boolean }>`
  display: ${(props) => (props.hideHero ? 'flex' : '')};
  align-items: ${(props) => (props.hideHero ? 'start' : 'center')};
  flex: ${(props) => (props.hideHero ? 'none' : '1 1 50%')};
  width: ${(props) => (props.hideHero ? '100%' : 'auto')};
  min-width: 0;
  box-sizing: border-box;
  padding: ${(props) => (props.hideHero ? '1em' : '4em')};
  ${media.compactNav} {
    flex: none;
    width: 100%;
    padding: ${space.lg} ${space.lg} 80px;
  }
`;
export const CreateSchoolYear = ({ hideHero = false }) => {
  const { t } = useTranslation();
  const { data: schoolYears, isLoading: schoolYearLoading } = useSchoolYears();
  const [selectedYear, setSelectedYear] = useState('choose');
  const generatedSchoolYears = generateSchoolYears(schoolYears?.items.map((schoolYear) => schoolYear.startYear));
  const { createSchoolYear, isLoading, errorMessages } = useCreateSchoolYear();

  const handleClick = () => createSchoolYear(parseInt(selectedYear));
  if (isLoading || schoolYearLoading) {
    return <Spinner SpinnerComponent={GridLoader} color={colors.blue500} />;
  }
  return (
    <FlexRowContainer>
      <HalfScreenHero shouldHide={hideHero} />
      <Content hideHero={hideHero}>
        {!hideHero && (
          <HeaderTextWithSubtext
            title={'Create an academic year'}
            subtext="Choose an academic year you would like to create"
          />
        )}
        <Select onChange={(e: ChangeEvent<HTMLSelectElement>) => setSelectedYear(e.target.value)} value={selectedYear}>
          <option value="choose">{t('Choose an academic year')}</option>
          {generatedSchoolYears?.map((schoolYear) => (
            <option key={schoolYear} value={schoolYear}>
              {schoolYear} / {schoolYear + 1}
            </option>
          ))}
        </Select>
        <CenterContent>
          <Button onClick={handleClick} disabled={selectedYear === 'choose'}>
            {t('Confirm')}
          </Button>
        </CenterContent>
        {errorMessages.map((error, index) => (
          <ErrorMessage key={index}>{error}</ErrorMessage>
        ))}
      </Content>
    </FlexRowContainer>
  );
};
