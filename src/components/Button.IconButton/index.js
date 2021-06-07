// @flow
import * as React from 'react';
import {View, TouchableOpacity} from 'react-native';
import style from './style';
import Icon from '../Icons';
import {AppStyles} from '../../App.style';
import Text from '../Text';

type Props = {
  text: string,
  icon: string,
  width: number, //if we passed null then we will fit the content
  onPress: () => void,
};
export const Button_IconButton = (props: Props) => {
  return (
    <TouchableOpacity
      onPress={props.onPress}
      style={[style.mainContainer, {width: props.width}]}>
      <View style={style.iconContainer}>
        <Icon
          name={'Plus'}
          width={15}
          height={15}
          fill={AppStyles.base_color_8}
        />
      </View>
      <Text type={'button'} style={style.text}>
        {props.text}
      </Text>
    </TouchableOpacity>
  );
};

Button_IconButton.defaultProps = {
  width: 150,
  text: 'Please Enter',
};
