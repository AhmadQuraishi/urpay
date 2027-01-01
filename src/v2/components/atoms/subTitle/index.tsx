import React from 'react';
import Text, {Align, TextSize, LabelTranslationType} from '../text';
import {StyleProp, ViewStyle} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import View from '../view';
export interface ISubTitleProps {
  label?: LabelTranslationType;
  numberOfLines?: number;
  textSize?: TextSize;
  style?: StyleProp<ViewStyle>;
  align?: Align;
  skeleton?: boolean;
  color?: string;
}
const SubTitle: React.FC<ISubTitleProps> = ({
  label,
  numberOfLines = 0,
  textSize = 'S',
  align,
  style,
  skeleton,
  color,
}) => {
  const viewStyle = useStyle(styles);

  return (
    <View style={style} skeleton={skeleton}>
      <Text
        label={label ?? ''}
        weight={'regular'}
        color={color ?? viewStyle.color}
        textSize={textSize}
        numberOfLines={numberOfLines}
        align={align}
      />
    </View>
  );
};

export default React.memo(SubTitle);
