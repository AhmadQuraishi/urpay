// @flow
import * as React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import Icon from '../Icons';
import style from './style';
import {AppStyles} from '../../App.style';

type Props = {
  title: string,
  onPress: () => void,
  style?: any,
  top: number,
};
export const AddCardButton = (props: Props) => {
  return (
    <TouchableOpacity style={style.mainContainer} onPress={props.onPress}>
      <View style={style.circle}>
        <Icon
          name={'Plus'}
          width={15}
          height={15}
          fill={`${AppStyles.base_color_10}`}
        />
      </View>
      <Text style={style.text}>{props.title}</Text>
    </TouchableOpacity>
  );
};
