import React from 'react';
import {StyleProp, View, ViewStyle} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import {DIVIDER_TYPES} from './constants';

type DividerType = (typeof DIVIDER_TYPES)[keyof typeof DIVIDER_TYPES];

interface IDividerProps {
  type: DividerType;
  style?: StyleProp<ViewStyle>;
}
const Divider: React.FC<IDividerProps> = ({type, style}) => {
  const viewStyle = useStyle(styles);
  return (
    <View style={style}>
      <View style={viewStyle[type]} />
    </View>
  );
};

export default React.memo(Divider);
