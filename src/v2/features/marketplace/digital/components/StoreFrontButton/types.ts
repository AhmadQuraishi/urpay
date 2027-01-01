
import type {ViewStyle} from 'react-native/Libraries/StyleSheet/StyleSheet';

export type StoreFrontButtonProps = {
  onPress: () => void,
  isSelected: boolean,
  text: string,
  imageUrl: string,
  textSize?: '46' | '42' | '24' | '20' | '18' | '16' | '14' | '12' | '10',
  containerStyles?: ViewStyle,
  index?: number,
};
