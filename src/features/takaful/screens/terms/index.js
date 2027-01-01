// @flow
import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {WebView} from 'react-native-webview';

import {PageSpace} from 'urpay/components';

import Button from 'src/components/ButtonV2';
import Screen from 'src/features/sadad/components/screen';
import {useTheme} from 'src/Theme/useTheme';
import {Util} from 'src/util';

type Params = {
  callback?: (boolean) => any,
};

const TakafulTerms = (props): React.Node => {
  const {AppStylesV2} = useTheme();
  const {t, i18n} = useTranslation();
  const {bottom} = useSafeAreaInsets();

  const {navigation, route} = props;
  const {callback} = route.params || {};

  const onPressAction = (flag: boolean) => {
    if (typeof callback === 'function') {
      callback(flag);
    }
    navigation.goBack();
  };

  const termsAndConditionsUri = Util.RemoteConfig.getTakafulMotorUrls();
  const pdfUrl = encodeURIComponent(termsAndConditionsUri);
  const viewerUrl = `https://docs.google.com/gview?embedded=true&url=${pdfUrl}`;

  return (
    <Screen withPadding={false} headerText={t('general.termsAndConditions')}>
      <View style={{flex: 1}}>
        <WebView
          startInLoadingState
          originWhitelist={['*']}
          source={{
            uri: Util.Functions.IsIOS() ? termsAndConditionsUri : viewerUrl,
          }}
          containerStyle={{flex: 1}}
        />

        <View
          style={{
            paddingHorizontal: AppStylesV2.page_padding,
            paddingBottom: bottom || 10,
            paddingTop: 12,
            // backgroundColor:'red'
          }}>
          <Button
            label={t('Decline.Button')}
            type={'secondary'}
            action={() => onPressAction(false)}
          />
          <PageSpace size={8} />
          <Button
            label={t('Accept.Button')}
            action={() => onPressAction(true)}
          />
        </View>
      </View>
    </Screen>
  );
};

export default TakafulTerms;
