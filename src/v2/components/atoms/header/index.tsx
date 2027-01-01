import React from 'react';
import Text, {LabelTranslationType, Weight} from '../text';
import {StyleProp, ViewStyle} from 'react-native';
import {HEADER_STYLES} from './constants';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import View from '../view';

type HeaderStyle = keyof typeof HEADER_STYLES;

interface IHeaderProps {
  label: LabelTranslationType;
  headerStyle: HeaderStyle;
  style?: StyleProp<ViewStyle>;
  color?: string;
  skeleton?: boolean;
  weight?: Weight;
}

const Header: React.FC<IHeaderProps> = ({
  headerStyle,
  label,
  style,
  skeleton,
  color,
  weight,
}) => {
  const viewStyle = useStyle(styles);
  return (
    <View style={style} skeleton={skeleton}>
      <Text
        label={label}
        {...viewStyle[headerStyle]}
        color={color || viewStyle[headerStyle]?.color}
        weight={weight || viewStyle[headerStyle]?.weight || 'bold'}
      />
    </View>
  );
};

export default React.memo(Header);
