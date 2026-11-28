import styled from '@emotion/styled';
import { ChangeEvent } from 'react';
import { useTranslation } from 'react-i18next';

import { Select } from '../../../shared/ui/common-styles.ts';
import { HeaderText } from '../../../shared/ui/header-text-with-subtext.tsx';
import { colors } from '../../../shared/ui/theme.ts';
import { touchInput } from '../../../shared/ui/touch.ts';
import { DashboardHeader } from '../../shell';
import { ContentContainer, DashboardContainer } from '../../shell';
import { Navigation } from '../../shell';
import { Divider } from '../../shell';

const SingleSetting = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2vh;
  padding: 1.5vw 0 1.5vw 1.7vw;
  width: max(17vw, min(240px, 100%));
`;
const SettingsSelect = styled(Select)`
  padding: 1vw 1vw;
  background-color: ${colors.borderStrong};
  //background-color: ${colors.borderStrong};
  border-radius: 1vw;
  border-width: 0;
  color: ${colors.textDarker};
  ${touchInput}
`;

export function Settings() {
  const { t, i18n } = useTranslation();
  const onLanguageChange = (event: ChangeEvent<HTMLSelectElement>) => i18n.changeLanguage(event.target.value);

  return (
    <DashboardContainer>
      <Navigation />
      <ContentContainer>
        <DashboardHeader text={t('Settings')} showSubtext={false} />
        <SingleSetting>
          <label htmlFor="language">
            <HeaderText>{t('Choose language')}</HeaderText>
          </label>
          <SettingsSelect id="language" onChange={onLanguageChange} value={i18n.language}>
            <option value="en">{t('English')}</option>
            <option value="hr"> {t('Croatian')}</option>
          </SettingsSelect>
        </SingleSetting>
        <Divider />
      </ContentContainer>
    </DashboardContainer>
  );
}
