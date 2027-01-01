// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View, TouchableOpacity} from 'react-native';
import styles from './style';
import Text from '../../../components/TextV2';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
type Props = {
  cardColor: any,
  cardIcon: any,
  headerText: string,
  subText: any,
  smallerSubText: string,
  onPress: any,
  subTextSize: string,
};

export const SelectedItem = (props: Props) => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  return (
    <TouchableOpacity
      {...getTestId('TouchableOpacity.b2e82a27-dc71-416a-9d17-234e0e2d8769')}
      onPress={props.onPress}
      style={[
        style.selectCardStyle,
        props.isSelected
          ? {
              borderWidth: 2,
              borderColor: AppStylesV2.primary,
              borderRadius: 18,
            }
          : null,
      ]}>
      <View
        {...getTestId('View.2d35878a-89bd-4a46-bad4-82d6fb1d9cd1')}
        style={{
          backgroundColor:
            typeof props.cardColor === 'function'
              ? props.cardColor()
              : props.cardColor,
          borderRadius: AppStylesV2.border_radius,
          height: '100%',
          flex: 1.2,
        }}>
        {props.cardIcon()}
      </View>
      <View
        {...getTestId('View.a9e5dfcb-90f5-4bc0-90c1-b567e01f8342')}
        style={{
          paddingHorizontal: 20,
          borderRadius: AppStylesV2.border_radius,
          flex: 1.6,
        }}>
        <Text
          {...getTestId('Text.dd5f793d-4eab-4f14-bac6-1abe4b1ab9d7')}
          size={'12'}
          color={AppStylesV2.content_paragraph}
          style={{marginBottom: 5}}>
          {props.headerText}
        </Text>
        <View
          {...getTestId('View.6b915b5e-fb1b-421f-b66c-a52dca924fb8')}
          style={{flexDirection: 'row'}}>
          <Text
            {...getTestId('Text.3ea2e0b8-2474-4baf-9509-dc2f89008b85')}
            size={props.subTextSize ? props.subTextSize : '16'}
            weight={'bold'}
            style={{alignSelf: 'flex-end'}}
            color={AppStylesV2.content_heading}>
            {typeof props?.subText === 'function'
              ? props?.subText()
              : props?.subText}
          </Text>
          <Text
            {...getTestId('Text.6cd844c1-1d8a-4f72-bd1b-6c9077c05dec')}
            size={'16'}
            weight={'bold'}
            color={AppStylesV2.content_heading}
            style={{
              alignSelf: 'center',
              marginTop: 3,
              marginHorizontal: 2,
            }}>
            {props.smallerSubText}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};
