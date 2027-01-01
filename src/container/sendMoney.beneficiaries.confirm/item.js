// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useDispatch} from 'react-redux';
import {View, TouchableOpacity} from 'react-native';
import Clipboard from '@react-native-clipboard/clipboard';

import styles from './style';
import Text from '../../components/Text';
import Icon from '../../components/Icons';

import {SetToast} from 'urpay/redux/redux.actions';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

type Props = {
  style: any,
  copyValue: string,
  title: string,
  subTitle: string,
};
export const DetailsScreen_Item = (props: Props): * => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const dispatch = useDispatch();

  const onCopy = () => {
    Clipboard.setString(props.copyValue);
    dispatch(SetToast('Value has been copied successfully', 'success'));
  };

  return (
    <View
      {...getTestId('View.2d0445a2-29e9-4c6c-8c36-a490d45ce711')}
      style={[style.itemContainer, props.style]}>
      <View
        {...getTestId('View.c4438377-8000-48c6-89cf-f3250c59ef88')}
        style={{flexDirection: 'column', marginLeft: 10}}>
        <Text
          {...getTestId('Text.7aea1c6f-3464-4515-bfa3-8f2162552cc1')}
          size={4}
          style={{color: AppStylesV2.content_paragraph, marginBottom: 5}}>
          {props.title}
        </Text>
        <Text
          {...getTestId('Text.fc1d26e7-a963-4e85-b35a-ebbcdb409ac6')}
          size={5}>
          {props.subTitle}
        </Text>
      </View>
      {props.copyValue !== undefined && (
        <TouchableOpacity
          {...getTestId(
            'TouchableOpacity.d6411c5f-d221-446a-b000-1e93bb0fb63b'
          )}
          onPress={onCopy}>
          <Icon
            {...getTestId('Icon.3f75c166-7e6d-4212-a14b-35c94e42597f')}
            name={'Copy'}
            width={25}
            height={25}
            fill={AppStylesV2.primary}
          />
        </TouchableOpacity>
      )}
    </View>
  );
};
