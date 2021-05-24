// @flow
import * as React from 'react';
import {View, TouchableOpacity, I18nManager} from 'react-native';
import style from './style';
import Icon from '../Icons';
import {AppStyles} from '../../App.style';
import Text from '../Text';

type Props = {
  icon: string,
  text: string,
  action: () => void,
  withBorder: boolean,
};
export const Payment_Modal_Item = (props: Props): any => {
  const checkIfCiroFont = () => {
    if (I18nManager.isRTL === true) {
      return style.ciroFontLineHeight;
    } else {
      return null;
    }
  };
  return (
    <TouchableOpacity
      style={[
        style.menuItem,
        {borderBottomWidth: props.withBorder === false ? 0 : 1},
      ]}
      onPress={props.action}>
      <Icon
        name={props.icon}
        width={30}
        height={30}
        fill={AppStyles.base_color_5}
      />
      <View>
        <Text
          size={6}
          weight={'regular'}
          style={[
            {color: AppStyles.base_color_1, marginLeft: 10, marginBottom: 2},
            checkIfCiroFont(),
          ]}>
          {props.text}
        </Text>
        <Text
          size={3}
          weight={'light'}
          style={[
            {color: AppStyles.base_color_4, marginLeft: 10},
            checkIfCiroFont(),
          ]}>
          {props.text}
        </Text>
      </View>
    </TouchableOpacity>
  );
};
