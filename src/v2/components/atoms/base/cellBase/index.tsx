import React, {useCallback, useMemo} from 'react';
import {ViewStyle, StyleProp} from 'react-native';
import TouchableOpacity from '../../touchableOpacity';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import View from '../../view';
interface CellProps {
  children: React.ReactNode;
  disabled?: boolean;
  selected?: boolean;
  style?: StyleProp<ViewStyle>;
  onPress?: (next: boolean) => void;
  skeleton?: boolean;
}

const CellBase: React.FC<CellProps> = ({
  children,
  selected,
  disabled,
  onPress,
  style,
  skeleton,
}) => {
  const viewStyle = useStyle(styles);

  const handlePress = useCallback(() => {
    onPress?.(!selected);
  }, [selected, onPress]);

  const containerStyle = useMemo(() => {
    return [
      viewStyle.container,
      selected ? viewStyle.selected : viewStyle.unSelected,
      style,
    ];
  }, [selected, viewStyle]);

  return (
    <View skeleton={skeleton}>
      <TouchableOpacity
        disabled={disabled || !onPress}
        onPress={handlePress}
        style={containerStyle}>
        {children}
      </TouchableOpacity>
    </View>
  );
};

export default React.memo(CellBase);
