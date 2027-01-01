import {useNavigation} from '@react-navigation/core';
import {t} from 'i18next';
import React from 'react';
import {WebView} from 'react-native-webview';
import {AppHeader} from 'src/components/AppHeaderV2';
import Config from 'src/features/gameContainer/utils/config';

const InAppWebView = () => {
  const navigation = useNavigation();
  const url = Config.getInstance().getTermsUrl();
  return (
    <>
      <AppHeader
        leftIcon={{icon: 'Cancel', action: navigation.goBack}}
        type="ACTION"
        headerText={t('moneyGram.termsAndConditions')}
      />
      <WebView source={{uri: url}} />
    </>
  );
};

export default InAppWebView;
