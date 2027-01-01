// @flow
import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {TouchableOpacity, View} from 'react-native';
import Icon from '../IconsV2';
import styles, {buttonSize} from './style';
import Text from '../TextV2';
import type {ViewStyle} from 'react-native/Libraries/StyleSheet/StyleSheet';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  icon: string,
  label: string,
  action?: () => void,
  iconSize?: number,
  style?: any,
  size: 64 | 42 | 28 | 18,
  iconFill?: string,
  iconViewStyles?: ViewStyle,
  disabled?: boolean,
};

const CircleButton = (props: Props): React.Node => {
  const style = useStyle(styles);
  const {AppStylesV2} = useTheme();
  return (
    <TouchableOpacity
      {...getTestId(
        'TouchableOpacity.b28a9496-d90b-4604-8b7e-92b74b230822.' + props.index
      )}
      onPress={props.action}
      disabled={props.disabled}
      style={[
        props.style,
        {
          justifyContent: 'flex-start',
          alignItems: 'center',
          flexDirection: 'row',
        },
      ]}>
      <Text
        {...getTestId(
          'Text.b5d922a6-31ea-4cb7-9cc9-b74d2ffc1a03.' + props.index
        )}
        size={'14'}
        align={'center'}
        color={AppStylesV2.content_action}
        style={style.label}>
        {props.label}
      </Text>
      <View
        {...getTestId(
          'View.803474d2-1226-4094-8c57-92a54e12868d.' + props.index
        )}
        style={[
          style.circleView,
          buttonSize(props.size),
          props.iconViewStyles,
        ]}>
        <Icon
          {...getTestId(
            'Icon.9494c700-8d44-4318-83ae-9770d90e2a57.' + props.index
          )}
          name={props.icon}
          fill={props.iconFill ?? AppStylesV2.content_inverted}
          width={props.iconSize || 14}
          height={props.iconSize || 14}
        />
      </View>
    </TouchableOpacity>
  );
};

export default CircleButton;
