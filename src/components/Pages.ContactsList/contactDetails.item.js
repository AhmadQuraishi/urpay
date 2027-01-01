// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View, TouchableOpacity} from 'react-native';
import {useDispatch} from 'react-redux';
import {useTranslation} from 'react-i18next';
import Clipboard from '@react-native-clipboard/clipboard';

import styles from './style';
import Text from '../Text';
import Icon from '../Icons';

import {SetToast} from 'urpay/redux/redux.actions';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

type Props = {
  style: any,
  copyValue: string,
  title: string,
  subTitle: string,
};
export const ContactDetails_Item = (props: Props) => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const {t} = useTranslation();
  const dispatch = useDispatch();

  const onCopy = () => {
    Clipboard.setString(props.copyValue);
    dispatch(SetToast(t('general.messages.46'), 'success'));
  };

  return (
    <View
      {...getTestId('View.1e57f11a-f10c-4aaf-98e6-8fde9164995d')}
      style={[style.itemContainer, props.style]}>
      <View
        {...getTestId('View.4298f557-e90b-4440-82fe-9e0697ef4c34')}
        style={{flexDirection: 'column'}}>
        <Text
          {...getTestId('Text.9c6214de-0d3c-4bfc-a3a4-534ba1d8e344')}
          size={4}
          style={{color: AppStylesV2.content_paragraph, marginBottom: 5}}>
          {props.title}
        </Text>
        <Text
          {...getTestId('Text.c934905a-0800-4fd2-9cc6-e9bb21cb0323')}
          size={5}>
          {props.subTitle}
        </Text>
      </View>
      {props.copyValue !== undefined && (
        <TouchableOpacity
          {...getTestId(
            'TouchableOpacity.cc5f0f51-1a7e-4a4f-86aa-5c4b30800108'
          )}
          onPress={onCopy}>
          <Icon
            {...getTestId('Icon.99bfd9d8-0563-48d7-b21e-6de878766fbe')}
            name={'Copy'}
            width={25}
            height={25}
            fill={AppStylesV2.content_secondary}
          />
        </TouchableOpacity>
      )}
    </View>
  );
};
