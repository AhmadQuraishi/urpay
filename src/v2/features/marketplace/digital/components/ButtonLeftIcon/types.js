// @flow

import type {ViewStyle} from 'react-native/Libraries/StyleSheet/StyleSheet';

export type ButtonLeftIconProps = {
  onPress: () => void,
  text: string,
  icon: string,
  iconSize?: number,
  iconFill?: string,
  bgColor?: string,
  textSize?: '46' | '42' | '24' | '20' | '18' | '16' | '14' | '12' | '10',
  containerStyles?: ViewStyle,
};
