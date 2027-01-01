// @flow
import React from 'react';
import {View} from 'react-native';
import style from './style';
import Text from '../TextV2';
import Icon from '../IconsV2';
import {Util} from 'urpay/utils';
import {PageSpace} from '../PageSpace/pageSpace';
import getTestId from 'urpay/utils/getTestId';
import {useTheme} from 'src/Theme/useTheme';
import type {TextStyle} from 'react-native/Libraries/StyleSheet/StyleSheet';

export type props = {
  type?: 'white' | 'blue',
  icon?: string,
  text: string,
  textSize?: string,
  iconColor?: string,
  textColor?: string,
  bgColor?: string,
  iconSize?: number,
  style?: any,
  index: number,
  textStyles?: TextStyle,
};

const Tags = (props: props) => {
  const {AppStylesV2} = useTheme();

  const setStyle = () => {
    switch (props.type) {
      case 'white':
        return AppStylesV2.content_inverted;
      case 'orange':
        return AppStylesV2.secondary_yellow;
      case 'blue':
        return AppStylesV2.background_light;
      case 'green':
        return `rgba(${Util.Functions.HexToRgb(
          AppStylesV2.content_positive
        )},0.1)`;
      case AppStylesV2.content_negative:
        return `rgba(${Util.Functions.HexToRgb(
          AppStylesV2.content_negative
        )},0.1)`;
      case 'yellow':
        return `rgba(${Util.Functions.HexToRgb(AppStylesV2.primary)},0.1)`;
      default:
        return AppStylesV2.background_light;
    }
  };

  const setIconColorStyle = () => {
    switch (props.type) {
      case 'white':
        return AppStylesV2.primary;
      case 'blue':
        return AppStylesV2.primary;
      default:
        return AppStylesV2.primary;
    }
  };

  const setTextColor = () => {
    switch (props.type) {
      case 'white':
        return AppStylesV2.content_heading;
      case 'blue':
        return AppStylesV2.primary;
      default:
        return AppStylesV2.primary;
    }
  };
  return (
    <View
      {...getTestId('View.ffc8b106-a59d-4142-a8ac-7e9e10cfaadf.' + props.index)}
      style={[
        style.tagsContainer,
        {backgroundColor: props.bgColor || setStyle()},
        props.style,
      ]}>
      {props.icon && (
        <Icon
          name={props.icon}
          height={props.iconSize || 14}
          fill={props.iconColor || setIconColorStyle()}
          width={props.iconSize || 14}
        />
      )}
      {props.text && (
        <>
          <PageSpace isHorizontal={true} size={4} />
          <Text
            {...getTestId(
              'Text.ffc8b106-a59d-4142-a8ac-7e9e10cfaadf.' + props.index
            )}
            size={props.textSize || '12'}
            color={props.textColor || setTextColor()}
            style={props.textStyles}>
            {props.text}
          </Text>
        </>
      )}
    </View>
  );
};

export default Tags;
