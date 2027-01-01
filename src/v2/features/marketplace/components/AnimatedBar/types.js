import {StyleProp, TextStyle, ViewStyle} from 'react-native';

type AnimatedBarPropsTypes = {
  animatedBarContent: Array<any>;
  overrideContainerStyle?: StyleProp<ViewStyle>;
  leadingIcon?: string;
  trailingIcon?: string;
  overrideStaticTextStyle?: StyleProp<TextStyle>;
  overrideDynamicTextStyle?: StyleProp<TextStyle>;
  leadingIconColor?: string;
  trailingIconColor?: string;
  trailingIconWidth?: number | string;
  trailingIconHeight?: number | string;
  leadingIconWidth?: number | string;
  leadingIconHeight?: number | string;
  staticTextSize?: number | string;
  dynamicTextSize?: number | string;
  animationDuration?: number;
};


export type {AnimatedBarPropsTypes};
