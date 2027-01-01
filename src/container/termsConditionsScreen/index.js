// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {ActivityIndicator, StyleSheet, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {WebView} from 'react-native-webview';

import {PageSpace} from 'src/components';

import Button from 'src/components/ButtonV2';
import Screen from 'src/features/sadad/components/screen';
import {useState} from 'react';
import {useTheme} from 'src/Theme/useTheme';

type Params = {
  callback?: (boolean) => any,
  url?: string,
};

const URPayTerms = (props): React.Node => {
  const {AppStylesV2} = useTheme();
  const [loading, setLoading] = useState(true);

  const {t, i18n} = useTranslation();
  const {bottom} = useSafeAreaInsets();

  const {navigation, route} = props;
  const {callback, url} = route.params || {};

  const onPressAction = (flag: boolean) => {
    if (typeof callback === 'function') {
      callback(flag);
    }
    navigation.goBack();
  };

  return (
    <Screen
      {...getTestId('Screen.61d400d9-5570-4ca5-bc3d-29db0a776dcf')}
      withPadding={false}
      headerText={t('general.termsAndConditions')}>
      <WebView
        {...getTestId('WebView.635b0a11-30b5-462b-a02b-600caa956d60')}
        onLoadStart={() => setLoading(true)}
        onLoadEnd={() => setLoading(false)}
        originWhitelist={['*']}
        source={{
          uri: url || `https://www.urpay.com.sa/${i18n.language}/app/terms`,
        }}
        containerStyle={{flex: 1}}
      />
      {loading && (
        <View
          {...getTestId('View.86754c67-2df4-4fe0-92dd-0417f041090e')}
          style={styles.loader}>
          <ActivityIndicator
            {...getTestId(
              'ActivityIndicator.e68e6094-b2a6-495f-9431-3950b7bfe7c9'
            )}
          />
        </View>
      )}
      <View
        {...getTestId('View.a903d664-0860-4082-8523-683b87178dc4')}
        style={{
          paddingHorizontal: AppStylesV2.page_padding,
          bottom: bottom || 10,
        }}>
        <Button
          label={t('Decline.Button')}
          type={'secondary'}
          action={() => onPressAction(false)}
        />
        <PageSpace
          {...getTestId('PageSpace.401fd541-3a81-4a03-a287-722e409959b9')}
          size={8}
        />
        <Button label={t('Accept.Button')} action={() => onPressAction(true)} />
      </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  loader: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default URPayTerms;
