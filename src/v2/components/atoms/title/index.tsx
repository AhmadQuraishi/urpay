import React from 'react';
import Text, { Align, TextSize, LabelTranslationType, Weight } from '../text';
import { StyleProp, ViewStyle } from 'react-native';
import { useStyle } from 'src/Theme/useStyle';
import styles from './styles';
import View from '../view';
export interface ITitleProps {
  label?: LabelTranslationType;
  numberOfLines?: number;
  textSize?: TextSize;
  weight?: Weight;
  align?: Align;
  style?: StyleProp<ViewStyle>;
  skeleton?: boolean;
  color?: string;
}
const Title: React.FC<ITitleProps> = ({
  label,
  numberOfLines,
  textSize = 'M',
  weight,
  style,
  align,
  skeleton,
  color,
}) => {
  const viewStyle = useStyle(styles);

  return (
    <View style={style} skeleton={skeleton}>
      <Text
        label={label ?? ''}
        color={color ?? viewStyle.color}
        textSize={textSize}
        numberOfLines={numberOfLines}
        align={align}
        weight={weight}
      />
    </View>
  );
};

export default React.memo(Title);
