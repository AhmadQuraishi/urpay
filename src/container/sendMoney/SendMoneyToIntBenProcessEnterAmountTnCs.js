// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View, TouchableOpacity, Modal} from 'react-native';
import {Field} from 'formik';
import Text from '../../components/Text';
import {useTranslation} from 'react-i18next';
import i18n from 'i18next';
import {WebView} from 'react-native-webview';
import {AppHeader} from '../../components/AppHeader';
import {CheckBox} from '../../components/Checkbox';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  setValue: (name: string, value: string) => void,
  type: 'MoneyGram' | 'H2H',
};
export const SendMoneyToIntBenProcessEnterAmountTnCs = (
  props: Props
): React.Node => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const [isShown, setIsShown] = React.useState(false);

  const toggleTermsAndConditions = () => {
    setIsShown(!isShown);
  };

  const getURI = () => {
    if (props.type === 'MoneyGram') {
      return `https://www.urpay.sa/${i18n.language}/app/tm/moneygram`;
    } else if (props.type === 'H2H') {
      return `https://www.urpay.sa/${i18n.language}/app/tm/alrajhi`;
    }
  };

  return (
    <>
      <View
        {...getTestId('View.c6c3e5f1-7cb1-4c18-8fd8-26e4297d8a38')}
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          marginVertical: 20,
        }}>
        <Field
          {...getTestId('Field.15d05314-5803-4db6-9a67-fc7a49df7042')}
          name={'termsAndConditions'}
          style={{borderRadius: 5}}
          color={AppStylesV2.secondary_yellow}
          size={20}
          component={CheckBox}
        />
        <View
          {...getTestId('View.468999d9-648f-40c6-be8b-cc370087edd0')}
          style={{flexDirection: 'row', alignItems: 'center'}}>
          <Text
            {...getTestId('Text.fc001887-bcf6-41f5-9f38-82e82e1a95f1')}
            size={4}
            weight={'light'}
            style={{marginLeft: 10}}>
            {t('moneyGram.agree')}
          </Text>
          <TouchableOpacity
            {...getTestId(
              'TouchableOpacity.35bbdc36-3c6b-4262-ab28-550d4af4cb00'
            )}
            style={{marginLeft: 2}}
            onPress={toggleTermsAndConditions}>
            <Text
              {...getTestId('Text.d0be0d2f-9936-4436-b4f8-cd5911836671')}
              size={4}
              weight={'bold'}
              style={{color: AppStylesV2.secondary_yellow}}>
              {t('moneyGram.termsAndConditions')}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
      <Modal
        {...getTestId('Modal.068c68cc-b853-4f9f-903f-98734100ad15')}
        visible={isShown}
        animationType={'slide'}>
        <AppHeader
          leftIcon={{icon: 'Cancel', action: toggleTermsAndConditions}}
          headerText={t('moneyGram.termsAndConditions')}
        />
        <WebView
          {...getTestId('WebView.aa210ffd-e91d-4932-8ad3-e422432ca42a')}
          originWhitelist={['*']}
          source={{
            uri: getURI(),
          }}
          containerStyle={{flex: 1}}
        />
      </Modal>
    </>
  );
};
