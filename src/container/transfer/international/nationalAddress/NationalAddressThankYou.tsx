import {AppHeader} from 'src/components/AppHeaderV2';
import React from 'react';
import {View} from 'react-native';
import getTestId from 'src/util/getTestId';
import Icon from 'src/components/IconsV2';
import {useNavigation} from '@react-navigation/core';
import {useTranslation} from 'react-i18next';
import Text from 'src/components/TextV2';
import {useTheme} from 'src/Theme/useTheme';
import Button from 'src/components/ButtonV2';

export default function () {
  const {AppStylesV2} = useTheme();
  const navigation = useNavigation();
  const {t} = useTranslation();
  return (
    <>
      <View
        {...getTestId('View.e7ce2644-5d0f-4899-a93a-6b0bb8b57c80')}
        style={{
          backgroundColor: AppStylesV2.background_action,
          height: '100%',
          alignItems: 'center',
          padding: AppStylesV2.page_padding,
        }}>
        <AppHeader
          type="ACTION"
          headerBackground={AppStylesV2.background_action}
          headerText={''}
        />
        <Icon
          {...getTestId('Icon.8df5510b-3d06-4d4f-9eb9-8e8b043cc50b')}
          name={'SuccessBlue'}
          width={180}
          height={180}
          style={{
            marginTop: 42,
          }}
        />
        <Text
          {...getTestId('Text.ce8a6417-6eda-401a-b68b-c21ec3eb09c4')}
          size="42"
          color={AppStylesV2.content_inverted}
          weight={'bold'}
          style={{marginTop: 32}}>
          {t('SuccessMsg.Title')}
        </Text>
        <Text
          {...getTestId('Text.62bd6220-af69-4c54-9e36-9da7ef4c0bf8')}
          align={'center'}
          weight={'regular'}
          size={'16'}
          color={AppStylesV2.content_inverted}
          style={{
            marginTop: 24,
          }}>
          {t('IntTransferNAddressSuccessMsg.Des')}
        </Text>

        <View
          style={{
            paddingHorizontal: AppStylesV2.page_padding,
            width: '100%',
            alignItems: 'flex-end',
            justifyContent: 'flex-end',
            flex: 1,
          }}>
          <Button
            label={t('General.Done')}
            action={navigation.goBack}
            containerStyle={{width: '100%', marginVertical: 16}}
          />
        </View>
      </View>
    </>
  );
}
