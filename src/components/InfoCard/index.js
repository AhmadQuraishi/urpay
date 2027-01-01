// @flow

import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {View, TouchableOpacity} from 'react-native';
import styles from './style';
import Text from '../TextV2';
import Icon from '../IconsV2';
import CardV2 from '../CardV2';
import type {ViewStyle} from 'react-native/Libraries/StyleSheet/StyleSheet';
import Button from '../ButtonV2';
import LottieView from 'src/components/LottieView';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  message: string,
  style?: any,
  onClose?: () => void,
  type?: 'dark' | 'light',
  textColor?: string,
  bgColor?: string,
  blurredBg?: boolean,
  withIcon?: boolean,
  withLottie?: boolean,
  withBorder?: boolean,
  lottieName?: string,
  lottieStyle?: ViewStyle,
  containerStyle?: ViewStyle,
  iconContainerStyle?: ViewStyle,
  onButtonPress?: () => void | Promise<void>,
  buttonIconName?: string,
  buttonLabel?: string,
  iconName?: string,
  showButton?: boolean,
  topCornerRadius?: number,
};

export const InfoCard = (props: Props) => {
  const style = useStyle(styles);
  const {AppStylesV2} = useTheme();

  const close = () => {
    props?.onClose?.();
  };

  const getBGcolor = () => {
    if (props.bgColor) {
      return props.bgColor;
    } else {
      return AppStylesV2.isDark
        ? AppStylesV2.background_action
        : AppStylesV2.button_secondary;
    }
  };

  const getTextcolor = () => {
    if (props.textColor) {
      return props.textColor;
    } else {
      return AppStylesV2.isDark
        ? AppStylesV2.content_heading
        : AppStylesV2.content_action;
    }
  };
  return (
    <CardV2
      topLeftCornerRadius={props.topCornerRadius}
      topRightCornerRadius={props.topCornerRadius}
      {...getTestId('CardV2.0641e6d1-2f97-4f41-9ae0-78ff1e6cde13')}
      style={[style.mainContainer, props.containerStyle]}
      blurred={props.blurredBg}
      backgroundColor={getBGcolor()}>
      {props.withLottie && (
        <LottieView
          name={props.lottieName}
          style={[style.lottie, props.lottieStyle]}
        />
      )}
      {props.withIcon && (
        <View
          {...getTestId('View.171d098c-78bc-4001-95bb-7f353fe6fa0f')}
          style={[
            AppStylesV2.isDark ? style.iconContainer : null,
            props.iconContainerStyle,
          ]}>
          <Icon
            {...getTestId('Icon.9ed748ef-39bc-4d39-8e7c-0a6af27df4c8')}
            name={
              props.iconName ??
              (AppStylesV2.isDark ? 'Information' : 'CircleInfo')
            }
            width={16}
            height={16}
            fill={getTextcolor()}
          />
        </View>
      )}
      <Text
        {...getTestId('Text.7a3ba59f-c4c9-4b4e-94f8-63762c6ef47d')}
        size={'14'}
        weight={'light'}
        style={style.text}
        color={getTextcolor()}>
        {props.message}
      </Text>
      {props.onClose && (
        <TouchableOpacity
          {...getTestId(
            'TouchableOpacity.21c44a24-5df6-448e-8036-6730da5037a2'
          )}
          onPress={close}>
          <Icon
            {...getTestId('Icon.68917e6e-e7f8-4167-be4d-d2928de22a31')}
            name={'CrossV4'}
            width={18}
            height={18}
            fill={getTextcolor()}
          />
        </TouchableOpacity>
      )}
      {!!props?.showButton && (
        <Button
          label={props.buttonLabel}
          action={props.onButtonPress}
          cornerRadius={8}
          size={'small'}
          icon={props.buttonIconName}
          iconFill={props.iconFill || AppStylesV2.content_inverted}
          type="primary"
          style={{paddingHorizontal: 12}}
        />
      )}
    </CardV2>
  );
};
