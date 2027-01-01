// @flow

import React from 'react';
import {View} from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import styles from './style';
// import Text from '../TextV2';
// import Icon from '../IconsV2';
// import CardV2 from '../CardV2';
import type {ViewStyle} from 'react-native/Libraries/StyleSheet/StyleSheet';
// import Button from '../ButtonV2';
import LottieView from 'src/components/LottieView';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import Card from 'src/v2/components/atoms/card';
import Icon from 'src/v2/components/atoms/media/icon';
import Text from 'src/v2/components/atoms/text';
import Button from 'src/v2/components/atoms/button';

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
    <Card
      topLeftCornerRadius={props.topCornerRadius}
      topRightCornerRadius={props.topCornerRadius}
      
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
          
          style={[
            AppStylesV2.isDark ? style.iconContainer : null,
            props.iconContainerStyle,
          ]}>
          <Icon
            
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
        label={props.message}
        textSize={'S'}
        weight={'regular'}
        style={style.text}
        color={getTextcolor()}
      />

      {props.onClose && (
        <TouchableOpacity
          
          onPress={close}>
          <Icon
            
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
          onPress={props.onButtonPress}
          // ={8}
          // ={'small'}
          icon={props.buttonIconName}
          iconFill={AppStylesV2.content_inverted}
        />
      )}
    </Card>
  );
};
