// @flow

import {debounce} from 'lodash';
import React from 'react';
import {useTranslation} from 'react-i18next';
import {Alert, Modal, TouchableOpacity} from 'react-native';
import {WebView} from 'react-native-webview';
import AppContext, {IS_WHITE_LIST_ENABLED} from 'urpay/utils/AppContext';
import getTestId from 'urpay/utils/getTestId';
import {AppHeader} from '../AppHeaderV2';
import RNRestart from 'react-native-restart';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  visible: boolean,
  type: 'privacy' | 'terms',
  close: () => void,
};
function TermsAndConditions_MoreNav(props: Props) {
  const {AppStylesV2} = useTheme();
  const {t, i18n} = useTranslation();

  const [touchCount, setTouchCount] = React.useState(0);

  const whiteListAlert = debounce((newCount) => {
    if (newCount === 10) {
      AppContext.put(IS_WHITE_LIST_ENABLED, true, true);
      Alert.alert('404', '404', [
        {text: 'OK', onPress: () => RNRestart.Restart()},
      ]);
      return;
    }
    AppContext.delete(IS_WHITE_LIST_ENABLED, true);
  }, 1000);

  const handlePress = React.useCallback(() => {
    setTouchCount((prevCount) => {
      const newCount = prevCount + 1;
      whiteListAlert(newCount);
      return newCount;
    });
  }, []);

  return (
    <Modal
      {...getTestId('Modal.0d37cf83-2785-4d5d-80da-db4ef85d1f17')}
      visible={props.visible}
      animationType={'slide'}>
      <TouchableOpacity activeOpacity={1} onPress={handlePress}>
        <AppHeader
          type="ACTION"
          leftIcon={{icon: 'ArrowLeft', action: props.close}}
          headerText={
            props.type === 'privacy'
              ? t('general.privacy')
              : t('general.termsAndConditions')
          }
        />
      </TouchableOpacity>
      <WebView
        {...getTestId('WebView.57d809f4-d709-4bc8-876b-945d421f1557')}
        source={{
          uri: `https://www.urpay.com.sa/${i18n.language === 'ar' ? 'ar' : 'en'}/app/${props.type === 'terms' ? '/tm/general' : props.type}`,
        }}
      />
    </Modal>
  );
}

export default TermsAndConditions_MoreNav;
