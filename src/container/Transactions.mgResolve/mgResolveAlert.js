// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import Icon from '../../components/Icons';
import Text from '../../components/Text';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  openResolve: () => {},
};

export const MgResolveAlert = (props: Props): any => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  return (
    <View
      {...getTestId('View.65577e59-1f55-4f9c-8d94-cdb884beddf6')}
      style={{
        flexDirection: 'row',
        marginTop: 10,
        justifyContent: 'space-around',
        alignItems: 'center',
        width: '100%',
        height: 50,
      }}>
      <View
        {...getTestId('View.1b9aa184-8219-46ec-b037-39516cc716ed')}
        style={{flex: 1, alignItems: 'center'}}>
        <Icon
          {...getTestId('Icon.d06d2455-f6fd-4832-9ff1-3aa8f114124b')}
          name={'Alert2'}
          width={20}
          height={20}
          fill={AppStylesV2.content_secondary}
        />
      </View>
      <View
        {...getTestId('View.c26f610c-54be-45c6-bdc6-e36fc214b18e')}
        style={{flex: 7}}>
        <Text
          {...getTestId('Text.6069228c-6a1c-4ed5-9315-977fe16d049b')}
          size={5}
          weight={'regular'}
          color={AppStylesV2.content_paragraph}>
          {t('transactions.messages.infoRequiredMsg')}
          <Text
            {...getTestId('Text.22f5f300-6061-4bf9-b414-069e9697fe09')}
            onPress={props.openResolve}
            size={5}
            weight={'bold'}
            color={AppStylesV2.content_secondary}>
            {' '}
            {t('transactions.tabHere')}
          </Text>
        </Text>
      </View>
    </View>
  );
};
