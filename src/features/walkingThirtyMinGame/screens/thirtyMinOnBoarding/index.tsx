import React from 'react';
import useController from './controller';
import {ScrollView, StyleSheet, View} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import {AppHeader} from 'src/components/AppHeaderV2';
import {useNavigation} from '@react-navigation/core';
import Guidelines from './components/guidlines';
import Button from 'src/components/ButtonV2';
import {t} from 'i18next';
import Config from '../../utils/config';
import PageContainer from 'src/components/PageContainer';
import TMLogo from './components/tmLogo';

const ThirtyMinOnBoarding = () => {
  const {navToMap, navToUserDashboard, reached, primaryButtonLabel} =
    useController();
  const style = useStyle(styles);
  const navigation = useNavigation();
  const guidelines = Config.getInstance().getConfig().guidelines;

  return (
    <PageContainer
      withScroll={false}
      withBottomPadding={false}
      withPadding={true}
      style={style.container}>
      <AppHeader
        type="DEFAULT"
        rightIcon={[
          {
            icon: 'Cancel',
            action: () => {
              navigation.goBack();
            },
          },
        ]}
      />
      <ScrollView showsVerticalScrollIndicator={false}>
        <TMLogo />

        <View style={style.guideline}>
          {guidelines.map((text, index) => (
            <Guidelines key={index} text={text} />
          ))}
        </View>
      </ScrollView>

      <View style={style.buttons}>
        <Button
          label={t('FindWalkLocations.Done')}
          type="secondary"
          action={navToMap}
        />
        <Button
          label={primaryButtonLabel}
          type="primary"
          action={navToUserDashboard}
          disabled={!reached}
        />
      </View>
    </PageContainer>
  );
};

export default ThirtyMinOnBoarding;

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      backgroundColor: AppStylesV2.background_default,
      flex: 1,
    },
    mainContainer: {
      backgroundColor: AppStylesV2.background_default,
      flex: 1,
    },
    guideline: {
      flexGrow: 1,
      justifyContent: 'space-between',
      gap: 16,
      paddingHorizontal: 8,
      paddingTop: AppStylesV2.page_padding * 2,
    },
    buttons: {
      gap: 8,
      paddingTop: AppStylesV2.page_padding / 2,
      paddingBottom: AppStylesV2.page_padding * 2,
    },
  });
