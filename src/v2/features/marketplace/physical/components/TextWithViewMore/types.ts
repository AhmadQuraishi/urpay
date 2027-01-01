
import type {TextStyle} from 'react-native/Libraries/StyleSheet/StyleSheet';

export type TextWithViewMoreProps = {
  title: string,
  text: string,
  withChevron?: boolean,
  withDropShadow?: boolean,
  titleStyles?: TextStyle,
  descriptionStyles?: TextStyle,
  children?: any,
};
