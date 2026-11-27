import styled from '@emotion/styled';
import { ChangeEvent, useState } from 'react';
import { useAsync } from 'react-async-hook';
import { useTranslation } from 'react-i18next';

import { Select } from '../../../shared/ui/common-styles.ts';
import { HeaderText } from '../../../shared/ui/header-text-with-subtext.tsx';
import { DashboardHeader } from '../../shell';
import { ContentContainer, DashboardContainer } from '../../shell';
import { Navigation } from '../../shell';
import { Divider } from '../../shell';

const SingleSetting = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2vh;
  padding: 1.5vw 0 1.5vw 1.7vw;
  width: 17vw;
`;
const SettingsSelect = styled(Select)`
  padding: 1vw 1vw;
  background-color: #d6d7da;
  //background-color: #d6d7da;
  border-radius: 1vw;
  border-width: 0;
  color: #424242;
`;

export function Settings() {
  const { t, i18n } = useTranslation();
  const [settings, setSettings] = useState({ language: i18n.language });
  const onLanguageChange = (event: ChangeEvent<HTMLSelectElement>) => {
    setSettings({ ...settings, language: event.target.value });
  };

  useAsync(async () => {
    await i18n.changeLanguage(settings.language);
  }, [settings.language]);

  return (
    <DashboardContainer>
      <Navigation />
      <ContentContainer>
        <DashboardHeader text={t('Settings')} showSubtext={false} />
        <SingleSetting>
          <HeaderText>{t('Choose language')}</HeaderText>
          <SettingsSelect onChange={onLanguageChange} value={i18n.language}>
            <option value="en">{t('English')}</option>
            <option value="hr"> {t('Croatian')}</option>
          </SettingsSelect>
        </SingleSetting>
        <Divider />
      </ContentContainer>
    </DashboardContainer>
  );
}
