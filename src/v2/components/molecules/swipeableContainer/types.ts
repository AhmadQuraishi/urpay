import type {StyleProp, ViewStyle} from 'react-native';
import type {LabelTranslationType} from '../../atoms/text';
import type {IButtonProps} from '../../atoms/button';

export interface SwipeableContainerProps {
  onClick?: () => void;
  text?: LabelTranslationType;
  icon?: string;
  children: React.ReactNode;
  swipeBothSides?: boolean;
  leftAction?: () => void;
  leftIcon?: string;
  leftText?: LabelTranslationType;
  index?: string | number;
  containerStyle?: StyleProp<ViewStyle>;
  childStyle?: StyleProp<ViewStyle>;
  actionType?: IButtonProps['type'];
  leftActionType?: IButtonProps['type'];
  actionTextColor?: string;
  leftActionTextColor?: string;
}
