// @flow

import getTestId from 'src/util/getTestId';
import React from 'react';
import {AppHeader} from '../../../../components/AppHeaderV2';
import {Modal, View} from 'react-native';
import {WebView} from 'react-native-webview';
import ButtonV2 from '../../../../components/ButtonV2';
import {useTranslation} from 'react-i18next';
import {useTheme} from 'src/Theme/useTheme';
type Props = {
  toggle: () => void,
  isTermAndConditionOpen: boolean,
  setHasConsented: (value: boolean) => void,
  source: string,
};
const TermsAndConditions = (props: Props) => {
  const {AppStylesV2} = useTheme();
  const {t, i18n} = useTranslation();
  const onAccept = () => {
    props.setHasConsented(true);
    props.toggle();
  };
  const onDecline = () => {
    props.setHasConsented(false);
    props.toggle();
  };

  return (
    <Modal
      {...getTestId('Modal.9da7327b-4237-41cf-adae-58ed2cf5e207')}
      visible={props.isTermAndConditionOpen}
      animationType={'slide'}>
      <AppHeader
        headerBackground={AppStylesV2.background_light}
        rightIcon={[
          {
            icon: 'Close',
            action: props.toggle,
            type: 'icon',
          },
        ]}
        headerText={t(
          props?.source === 'privacy'
            ? 'general.privacy'
            : 'general.termsAndConditions'
        )}
      />
      <View
        {...getTestId('View.bbaff0d8-2859-4185-9cca-3de3e212c71e')}
        style={{flex: 1, backgroundColor: AppStylesV2.background_default}}>
        <WebView
          {...getTestId('WebView.47695f16-b77a-4e57-9355-6e11a7fed725')}
          originWhitelist={['*']}
          source={{
            uri: `https://www.urpay.com.sa/${i18n.language === 'ar' ? 'ar' : 'en'}/app/${props.source === 'terms' ? '/tm/general' : props.source}`,
          }}
        />
        <View
          {...getTestId('View.242975a1-efba-401c-aa3b-8caa5d7dd159')}
          style={{
            margin: AppStylesV2.page_padding,
            marginBottom: 26,
          }}>
          <ButtonV2
            {...getTestId('ButtonV2.fbd1eced-c1cd-429a-971c-99cacbc6df20')}
            label={t('Decline.Button')}
            action={onDecline}
            type={'secondary'}
            style={{marginBottom: 10}}
          />
          <ButtonV2
            {...getTestId('ButtonV2.87ac9ae3-955a-41b9-a112-886efde6b543')}
            label={t('general.accept')}
            action={onAccept}
          />
        </View>
      </View>
    </Modal>
  );
};

export default TermsAndConditions;
