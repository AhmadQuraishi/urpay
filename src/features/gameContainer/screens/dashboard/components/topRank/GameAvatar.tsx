// @flow
import * as React from 'react';
import {TouchableOpacity, View} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import getTestId from 'src/util/getTestId';
import {Util} from 'urpay/utils';
import styles from './style';
import Text from 'src/components/TextV2/TextV2';

export type Props = {
  type?: 'img' | 'icon' | 'text';
  name: string;
  color?: string;
  bgColor: string;
  size: 42 | 56 | 34 | 88 | number;
  onPress?: () => void;
  style?: any;
  withBorder?: boolean;
  disabled?: boolean;
  borderWidth?: number;
  borderColor?: string;
  hitSlop: number;
};

export const GameAvatar = ({size = 42, hitSlop = {bottom: 5, left: 5, right: 5, top: 5}, ...props}: Props) => {
  const style = useStyle(styles);
  const {AppStylesV2} = useTheme();

  return (
    <TouchableOpacity
      {...getTestId(`GameAvatar-${props?.name}`)}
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
          {
            <Text
              weight="bold"
              size={props.fontSize}
              style={{textAlign: 'center'}}
              color={props.color ?? AppStylesV2.content_inverted}>
              {props.name || '---'}
            </Text>
          }
        </View>
      </View>
    </TouchableOpacity>
  );
};
