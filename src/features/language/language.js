import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import { StyleSheet, View, FlatList } from 'react-native';
import { AppHeader } from '../../components/AppHeaderV2';
import { SwitcherTabs } from '../../components/TabsV2/switcherTabs';
import Text from '../../components/TextV2';

import _ from 'lodash';
import LanguageCell from './components/cell';
import SelectedLanguageView from './components/selectedLang';
import FloatButton from 'src/components/floatingButton';
import { PageSpace } from 'urpay/components';
import { useController } from './useController';
import { TAB_NOTIFICATION, TAB_APPLICATION } from './constants';
import { useTheme } from 'src/Theme/useTheme';
import { useStyle } from 'src/Theme/useStyle';

const Language = () => {
  const { AppStylesV2 } = useTheme();
  const styles = useStyle(style);
  const {
    loading,
    onPress,
    displayLanguages,
    currentLanguage,
    userConsumerId,
    selectedTab,
    changeTab,
    options,
    go,
    applicationLanguage,
    notificationLanguage,
    t,
    changeLanguage,
    canSave,
  } = useController();

  const renderItem = React.useCallback(
    ({ item }) => {
      return (
        <LanguageCell
          language={item}
          onPress={onPress}
          selectedTab={selectedTab}
          selectedLanguage={
            selectedTab == TAB_APPLICATION
              ? applicationLanguage
              : notificationLanguage
          }
        />
      );
    },
    [selectedTab, applicationLanguage, notificationLanguage]
  );

  return (
    <View style={styles.container}>
      {!!userConsumerId ? (
        <AppHeader
          bgColor={AppStylesV2.background_default}
          statusBarStyle={'dark-content'}
          headerText={t('Dashboard.Language.Header')}
          headerColor={AppStylesV2.content_heading}
          leftIcon={{
            icon: 'ArrowLeft',
            fill: AppStylesV2.primary,
            action: go,
          }}
        />
      ) : (
        <>
          <AppHeader
            bgColor={AppStylesV2.background_default}
            statusBarStyle={'dark-content'}
            headerText={t('Dashboard.Language.Header')}
            headerColor={AppStylesV2.content_heading}
            rightIcon={[
              {
                icon: 'Cancel',
                fill: AppStylesV2.primary,
                action: go,
              },
            ]}
          />
        </>
      )}
      <View style={styles.content}>
        {!!userConsumerId && (
          <>
            <SwitcherTabs
              {...getTestId(
                'SwitcherTabs.6d99f2aa-aa05-4d5c-8335-65271da508c7'
              )}
              activeTab={selectedTab}
              items={options}
              onPress={changeTab}
              style={{
                marginTop: 24,
              }}
            />

            <SelectedLanguageView language={currentLanguage} />
            <Text
              {...getTestId('Text.90c717d6-69f7-4252-9810-a984787e832a')}
              size="20"
              style={styles.header}
              weight={'bold'}
            >
              {t('Notification.NotifLanguage.Section')}
            </Text>
          </>
        )}
        <PageSpace />
        <FlatList
          keyExtractor={(item) => item?.code}
          data={displayLanguages}
          renderItem={renderItem}
          bounces={false}
          showsVerticalScrollIndicator={false}
        />
      </View>
      <FloatButton
        {...getTestId('FloatButton.00635da5-f2b3-4fc2-9ab6-4a70d8a0692c')}
        onPress={changeLanguage}
        loading={loading}
        label={t('Save.Button')}
        disabled={canSave}
      ></FloatButton>
    </View>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: AppStylesV2.background_default,
    },
    content: {
      flex: 1,
      marginHorizontal: 16,
      marginBottom: 96,
    },
    bottom: {
      flex: 1,
      justifyContent: 'flex-end',
    },
    butttonStyle: {
      marginBottom: 30,
      margin: 16,
      backgroundColor: AppStylesV2.primary,
    },
    tabStyle: {
      backgroundColor: AppStylesV2.background_tabs, // double check
      borderRadius: 16,
      paddingHorizontal: 16,
    },
    list: {
      marginTop: 8,
    },
    rowContainer1: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'flex-start',
      margin: 16,
    },
    rowContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginVertical: 24,
      paddingHorizontal: 12,
      height: 62,
      borderRadius: 15,
    },
    header: {
      marginVertical: 16,
      marginHorizontal: 12,
    },
    label: {
      marginStart: 8,
    },
    labelContainer: {
      flex: 1,
      justifyContent: 'center',
    },
  });

export default Language;
