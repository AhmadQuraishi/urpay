// @flow
import React from 'react';
import {View, TouchableOpacity, Keyboard} from 'react-native';
import Text from '../../TextV2';
import Icon from '../../IconsV2';
import styles from './style';
import getTestId from 'urpay/utils/getTestId';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

import type {ViewStyle} from 'react-native/Libraries/StyleSheet/StyleSheet';
type Props = {
  showLeftBtn: boolean,
  leftBtnIcon: string,
  decrementItem: any,
  incrementItem: any,
  qty: number,
  style: Object,
  circleViewStyle: Object,
  iconSize: number,
  showMinusIconOnly?: boolean,
  textSize: string,
  trashIconName?: string,
  plusIconName?: string,
  minusIconName?: string,
  iconFill?: string,
  circleViewMinusStyle?: ViewStyle,
};
const Quantity = (props: Props) => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);

  return (
    <View
      {...getTestId(`View_container_${props.itemIndex}`)}
      style={[style.main, props.style]}>
      {!props.showLeftBtn && props.qty < 2 ? (
        <View />
      ) : (
        <TouchableOpacity
          {...getTestId(`decrementItem_${props.itemIndex}`)}
          onPress={props.decrementItem}
          style={[
            style.circleView,
            props.circleViewStyle,
            props.circleViewMinusStyle,
          ]}>
          <Icon
            name={
              props.showMinusIconOnly
                ? (props.minusIconName ?? 'Minus')
                : props.qty > 1
                  ? (props.minusIconName ?? 'Minus')
                  : (props.trashIconName ?? 'Trash')
            }
            width={props.iconSize ?? 18}
            height={props.iconSize ?? 18}
            fill={props.iconFill ?? AppStylesV2.primary}
          />
        </TouchableOpacity>
      )}
      <Text
        {...getTestId(`quantity_${props.itemIndex}`)}
        size={props.textSize ?? '20'}
        weight={'regular'}
        style={{textAlign: 'center', paddingHorizontal: 13}}>
        {props.qty}
      </Text>
      <TouchableOpacity
        {...getTestId(`incrementItem_${props.itemIndex}`)}
        onPress={props.incrementItem}
        style={[style.circleView, props.circleViewStyle]}>
        <Icon
          name={props.plusIconName ?? 'Plus'}
          width={props.iconSize ?? 18}
          height={props.iconSize ?? 18}
          fill={props.iconFill ?? AppStylesV2.primary}
        />
      </TouchableOpacity>
    </View>
  );
};

export default Quantity;
