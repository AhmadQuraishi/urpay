// @flow
import React, { useMemo } from 'react';
import type { Node } from 'react';
import { ActivityIndicator, View, TouchableOpacity } from 'react-native';
import Text from '../TextV2';
import { debounce } from 'lodash';
import { Util } from 'urpay/utils';
import IconsV2 from '../IconsV2';
import type {
  TextStyle,
  ViewStyle,
} from 'react-native/Libraries/StyleSheet/StyleSheet';
import getTestId from 'src/util/getTestId';
import { useStyle } from 'src/Theme/useStyle';
import style from './style';
import { useTheme } from 'src/Theme/useTheme';

export type ButtonProps = {
  key?: any,
  type?: 'primary' | 'secondary' | 'tertiary' | 'transparent' | 'cancel',
  textColor?: string,
  label: string,
  containerStyle?: ViewStyle,
  style?: ViewStyle,
  fontStyle?: TextStyle,
  loading?: boolean,
  disabled?: boolean,
  action?: () => void | Promise<void>,
  icon?: string,
  iconStyle?: string,
  iconContainerStyle?: string,
  iconSize?: number,
  size?: 'large' | 'medium' | 'small',
  iconFill?: string,
  cornerRadius?: number,
  index?: number,
};

const Button = ({
  type = 'primary',
  disabled = false,
  loading = false,
  size = 'large',
  ...props
}: ButtonProps): Node => {
  const styles = useStyle(style);
  const { AppStylesV2 } = useTheme();

  const testIDs = getTestId(
    `${type}-${props?.action?.name}-${props.index || 'main'}`
  );
  const setBtStyle = () => {
    switch (type) {
      case 'primary':
        return styles.primaryContainer;
      case 'secondary':
        return styles.secondaryContainer;
      case 'transparent':
        return styles.transparentContainer;
      case 'tertiary':
        return styles.tertiary;
      case 'cancel':
        return size === 'small'
          ? styles.cancelContainerSmall
          : styles.cancelContainer;
      default:
        return styles.primaryContainer;
    }
  };

  const setBtnHeight = () => {
    switch (size) {
      case 'large':
        return { height: 56 };
      case 'medium':
        return { height: 48 };
      case 'small':
        return { height: 38 };
      default:
        return { height: 56 };
    }
  };

  const setBtnTextSize = () => {
    switch (size) {
      case 'large':
        return '16';
      case 'medium':
        return '14';
      case 'small':
        return '12';
      default:
        return '14';
    }
  };

  const setTextColor = () => {
    switch (type) {
      case 'primary':
        return AppStylesV2.content_inverted;
      case 'secondary':
        return AppStylesV2.content_action;
      case 'transparent':
        return props.textColor ? props.textColor : AppStylesV2.primary;
      case 'tertiary':
        return props.textColor ? props.textColor : AppStylesV2.button_primary;
      case 'cancel':
        return size === 'small'
          ? AppStylesV2.content_negative
          : AppStylesV2.content_inverted;
    }
  };

  const onPress = useMemo(
    () =>
      debounce(
        props.action ? props.action : () => {},
        Util.Constants.BUTTON_TIMEOUT,
        {
          leading: true,
          trailing: false,
        }
      ),
    [props.action]
  );

  const onPressIn = () => {
    onPress();
  };

  if (size === 'small') {
    return (
      <TouchableOpacity
        {...testIDs}
        style={[
          styles.smallBtn,
          setBtStyle(),
          disabled === true
            ? type === 'primary'
              ? styles.disabled
              : styles.disabledOpacity
            : null,
          props.style,
        ]}
        onPress={onPress}
        onPressIn={onPressIn}
        disabled={disabled}
      >
        {loading ? (
          <View style={styles.mainContent}>
            <ActivityIndicator color={setTextColor()} />
          </View>
        ) : (
          <View style={[styles.mainContent, props.iconContainerStyle]}>
            {props.icon ? (
              <IconsV2
                name={props.icon}
                width={props.iconSize ?? 16}
                height={props.iconSize ?? 16}
                fill={props.iconFill ?? setTextColor()}
                style={[props.label ? { marginRight: 3 } : {}, props.iconStyle]}
              />
            ) : null}
            {props.label ? (
              <Text
                size={setBtnTextSize()}
                color={setTextColor()}
                style={props.fontStyle}
              >
                {props.label}
              </Text>
            ) : null}
          </View>
        )}
      </TouchableOpacity>
    );
  }
  return (
    <TouchableOpacity
      {...testIDs}
      style={[
        styles.mainContainer,
        setBtnHeight(),
        disabled === true
          ? type === 'primary'
            ? styles.disabled
            : styles.disabledOpacity
          : null,
        props.containerStyle,
      ]}
      onPress={onPress}
      disabled={disabled}
      onPressIn={onPressIn}
    >
      <View
        style={[
          setBtnHeight(),
          type === 'transparent' ? { width: 'auto' } : styles.fullWidth,
          props.style,
          {
            cornerSmoothing: 1,
            borderRadius: props?.cornerRadius
              ? props?.cornerRadius
              : AppStylesV2.border_radius,
            ...setBtStyle(),
          },
          disabled === true
            ? type === 'primary'
              ? styles.disabled
              : styles.disabledOpacity
            : null,
        ]}
      >
        {loading ? (
          <View style={styles.mainContent}>
            <ActivityIndicator color={setTextColor()} />
          </View>
        ) : (
          <View style={[styles.mainContent, props.iconContainerStyle]}>
            {props.icon ? (
              <IconsV2
                name={props.icon}
                width={props.iconSize ? props.iconSize : 20}
                height={props.iconSize ? props.iconSize : 20}
                fill={props.iconFill ?? setTextColor()}
                style={[{ marginRight: 4 }, props.iconStyle]}
              />
            ) : null}
            <Text
              size={setBtnTextSize()}
              color={setTextColor()}
              style={props.fontStyle}
            >
              {props.label}
            </Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};
export default Button;
