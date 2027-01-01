// @flow
import * as React from 'react';
import {TouchableOpacity, View} from 'react-native';
import Icon from '../IconsV2';
import styles from './style';
import {Util} from 'urpay/utils';
import Text from '../TextV2';
import getTestId from 'src/util/getTestId';
import {Avatar_Img} from './components/img';
import {Avatar_SecondaryIcon} from './components/secondaryIcon';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

type Rect = {bottom?: ?number, left?: ?number, right?: ?number, top?: ?number};

export type secondaryIconType = {
  type: 'img' | 'icon' | 'flag',
  bgColor: string,
  name: string,
  color: string,
  borderColor: string,
  height?: number,
  width?: number,
  resizeMode?: string,
  imgStyle?: any,
};

export type Props = {
  type?: 'img' | 'icon' | 'text',
  name: string,
  color?: string,
  bgColor: string,
  size: 42 | 56 | 34 | 88 | number,
  onPress?: () => void,
  style?: any,
  withSecure?: boolean,
  imageHeaders?: boolean,
  imgResizeMode: string,
  secondaryIcon?: secondaryIconType,
  withBorder?: boolean,
  isUriPath: boolean,
  disabled?: boolean,
  handleError?: boolean,
  defaultImage?: string,
  borderWidth?: number,
  borderColor?: string,
  hitSlop: Rect | number,
  isLocalImg?: boolean,
};

export const Avatar = ({imgResizeMode = 'cover', size = 42, isUriPath = true, hitSlop = {bottom: 5, left: 5, right: 5, top: 5}, ...props}: Props): * => {
  const style = useStyle(styles);
  const {AppStylesV2} = useTheme();

  const getTextSize = (size) => {
    switch (size) {
      case 34:
      case 42:
        return '14';
      case 56:
        return '16';
      case 88:
        return '32';
      default:
        return '14';
    }
  };

  const getLabelSize = () => {
    switch (size) {
      case 34:
        return '8';
      case 42:
        return '10';
      case 56:
        return '14';
      default:
        return '14';
    }
  };

  return (
    <TouchableOpacity
      {...getTestId(`avatar-${props?.name}-${props?.testIDsKey || ''}`)}
      disabled={props.disabled || props.onPress === undefined}
      onPress={props.onPress}
      hitSlop={hitSlop}
      style={[props.style, style.mainContainer]}>
      <View>
        <View
          style={[
            {
              height: size,
              width: size,
              backgroundColor: props.bgColor,
              borderRadius: size,
              borderColor: props.borderColor ?? AppStylesV2.secondary_yellow, // must be changed
              borderWidth: props.withBorder ? props.borderWidth : 0,
            },
            style.insideContainer,
          ]}>
          {props.type === 'img' ? (
            <Avatar_Img
              name={props.name}
              size={size}
              isLocalImg={props.isLocalImg}
              imgResizeMode={imgResizeMode}
            />
          ) : props.type === 'text' ? (
            <Text
              size={getTextSize(size)}
              style={{textAlign: 'center'}}
              color={props.color ?? AppStylesV2.content_inverted}>
              {Util.Functions.GetCharsFromString(props.name || '---')}
            </Text>
          ) : (
            <Icon
              name={props.name}
              width={size / 2}
              height={size / 2}
              style={props.iconStyle}
              fill={props.color || 'transparent'}
            />
          )}
        </View>
      </View>
      {props.secondaryIcon?.name && (
        <Avatar_SecondaryIcon {...props.secondaryIcon} size={size} />
      )}
      {props.label && (
        <Text size={getLabelSize} color={props.color}>
          {props.label}
        </Text>
      )}
    </TouchableOpacity>
  );
};
