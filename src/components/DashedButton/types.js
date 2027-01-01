// @flow
import { StyleProp, ViewStyle, ImageStyle, ColorValue } from 'react-native';

type DashedButtonProps = {
  onPress: () => void,
  icon?: string,
  text?: string,
  borderType?: 'dashed' | 'normal',
  containerStyle?: StyleProp<ViewStyle>,
  cardStyle?: StyleProp<ViewStyle>,
  iconStyle?: StyleProp<ImageStyle>,
  bgColorIcon?: ColorValue,
  textColor?: ColorValue,
  cardBackgroundColor?: ColorValue,
};

export type { DashedButtonProps };
