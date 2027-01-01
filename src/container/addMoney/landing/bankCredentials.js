// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';
import Clipboard from '@react-native-clipboard/clipboard';

import styles from '../style';
import Text from '../../../components/TextV2';
import Icon from '../../../components/IconsV2';
import Button from '../../../components/ButtonV2';
import i18n from '../../../i18next/i18n';

import {SetToast} from 'urpay/redux/redux.actions';
import {
  getUserConsumerName,
  getUserVirtualIBAN,
} from 'urpay/redux/redux.selectors';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

export const BankCredentials = () => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const consumerName = useSelector(getUserConsumerName);
  const virtualIBAN = useSelector(getUserVirtualIBAN);
  const language: string = i18n.language;

  const getName = () => {
    const name = consumerName[language];
    if (name) {
      return name;
    } else {
      return consumerName.en;
    }
  };

  const copyItem = (type: string) => {
    switch (type) {
      case 'name':
        Clipboard.setString(getName());
        dispatch(SetToast(t('general.messages.52'), 'success'));
        break;
      case 'iban':
        Clipboard.setString(virtualIBAN || '---');
        dispatch(SetToast(t('general.messages.46'), 'success'));
        break;
    }
  };

  return (
    <View
      {...getTestId('View.62befafd-37fe-4d69-b470-4cf9c6172faf')}
      style={style.bankCredantialsContainer}>
      <View
        {...getTestId('View.c98ffb21-fe81-46c4-987d-69532ad26a66')}
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          marginBottom: 10,
        }}>
        <Text
          {...getTestId('Text.6c959181-0e14-409e-9ca6-27bcdb1ce714')}
          color={AppStylesV2.content_inverted}
          weight={'bold'}
          size={'24'}>
          {t('Home.AccountDetails.Title')}
        </Text>
        <Icon
          {...getTestId('Icon.7909cbaa-e0f6-4577-b738-b8df0935350e')}
          name={'RajhiV2'}
          width={80}
          height={30}
        />
      </View>
      <View
        {...getTestId('View.026bba14-03b7-4613-bbe2-5827b19369f8')}
        style={[style.keyValueContainer]}>
        <View
          {...getTestId('View.9397300b-73ca-4efa-98e4-686da3f8e662')}
          style={[style.keyValueLeft, {flex: 1}]}>
          <Text
            {...getTestId('Text.bd803ea1-e1ba-4c81-857d-4b4de1502199')}
            size={'10'}
            color={AppStylesV2.background_light_60}
            style={{marginVertical: 6}}>
            {t('Home.AccountDetails.Label1')}
          </Text>
          <Text
            {...getTestId('Text.fcecefdb-9eee-4c4e-a282-4736790524f4')}
            size={'14'}
            numberOfLines={1}
            color={AppStylesV2.content_inverted}>
            {getName()}
          </Text>
        </View>
        <Button
          index={0}
          size={'small'}
          type={'secondary'}
          label={t('Home.AccountDetails.ActionButton')}
          icon={'Copy'}
          style={{width: 'auto', paddingVertical: 5}}
          action={copyItem.bind(this, 'name')}
        />
      </View>
      <View
        {...getTestId('View.4449ff9e-927b-4415-8a05-32da5f466422')}
        style={[
          style.keyValueContainer,
          {
            borderBottomWidth: 0,
            alignItems: 'flex-end',
            paddingBottom: 0,
          },
        ]}>
        <View
          {...getTestId('View.8ef9770f-0c95-4d6c-9f9a-bfd2a75705a8')}
          style={[style.keyValueLeft, {flex: 1}]}>
          <Text
            {...getTestId('Text.e53429cb-0a64-4da6-b830-29b0f010b222')}
            size={'10'}
            color={AppStylesV2.background_light_60}
            style={{marginVertical: 6}}>
            {t('Home.AccountDetails.Label2')}
          </Text>
          <Text
            {...getTestId('Text.6a26cb82-8eb3-431a-8d46-f2211d1db429')}
            size={'14'}
            numberOfLines={1}
            color={AppStylesV2.content_inverted}>
            {virtualIBAN || '----'}
          </Text>
        </View>
        <Button
          index={1}
          size={'small'}
          type={'secondary'}
          label={t('Home.AccountDetails.ActionButton')}
          icon={'Copy'}
          style={{width: 'auto', paddingVertical: 5}}
          action={copyItem.bind(this, 'iban')}
        />
      </View>
    </View>
  );
};
