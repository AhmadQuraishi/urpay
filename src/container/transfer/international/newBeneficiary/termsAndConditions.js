// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View} from 'react-native';
import {useTranslation} from 'react-i18next';
import Button from '../../../../components/ButtonV2';
import {AppHeader} from '../../../../components/AppHeaderV2';
import {useNavigation} from '@react-navigation/native';
import Text from '../../../../components/TextV2';
import {PageSpace} from '../../../../components/PageSpace/pageSpace';
import {useTheme} from 'src/Theme/useTheme';

export const TermsAndConditions = (props) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const navigation = useNavigation();

  const closeAndAccept = () => {
    props.route.params.setAccept(true);
    navigation.goBack();
  };
  const closeAndDecline = () => {
    props.route.params.setAccept(false);
    navigation.goBack();
  };

  return (
    <View
      {...getTestId('View.e8547b2d-50ab-438c-bc41-94dc8b57549f')}
      style={{
        // flex: 1,
        height: '100%',
        alignItems: 'center',
        backgroundColor: AppStylesV2.background_default,
        paddingHorizontal: 15,
      }}>
      <AppHeader
        bgColor={AppStylesV2.background_default}
        statusBarStyle={'dark-content'}
        headerText={t('IntTransfer.Disclaimer.Header')}
        rightIcon={[
          {
            icon: 'Cancel',
            fill: AppStylesV2.primary,
            action: navigation.goBack,
          },
        ]}
      />
      <View
        {...getTestId('View.165287c7-e8a0-4c00-9719-822463799db0')}
        style={{alignItems: 'flex-start'}}>
        <Text
          {...getTestId('Text.d4570afb-d4ae-44da-928f-cc9ed5297141')}
          weight={'bold'}
          size={16}>
          {t('IntTransfer.Disclaimer.Title')}
        </Text>
        <PageSpace
          {...getTestId('PageSpace.a635b01f-dada-423d-8386-7775c06f695a')}
        />
        <Text
          {...getTestId('Text.2fb73af7-af8a-4916-afc1-730c22f8c847')}
          size={14}
          color={AppStylesV2.content_paragraph}>
          {t('IntTransfer.Disclaimer.Description')}
        </Text>
      </View>
      <View
        {...getTestId('View.1f1741f0-ab76-4f31-9736-55a830e0b535')}
        style={{
          width: '100%',
          alignItems: 'center',
          position: 'absolute',
          bottom: 50,
        }}>
        <Button
          label={t('Decline.Button')}
          action={closeAndDecline}
          containerStyle={{width: '100%'}}
          type={'secondary'}
          textColor={AppStylesV2.primary}
        />
        <Button
          label={t('Accept.Button')}
          action={closeAndAccept}
          style={{marginTop: 20}}
          containerStyle={{width: '100%'}}
        />
      </View>
    </View>
  );
};
