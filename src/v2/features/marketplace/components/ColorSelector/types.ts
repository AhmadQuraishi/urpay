import {StyleProp, ViewStyle} from 'react-native';

type ColorSelectorType = {
  multiplySize?: 1 | 2 | 3;
  onSelectColor: (index: number) => void;
  selectedIndex: number;
  data: string[];
  title?: string;
  colorsContainerStyles?: StyleProp<ViewStyle>;
};

export type {ColorSelectorType};
