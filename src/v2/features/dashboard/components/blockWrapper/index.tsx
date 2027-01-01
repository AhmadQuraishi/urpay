import React from 'react';
import {StyleProp, View, ViewStyle} from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';

interface IBlockUserWrapperProps {
  isBlocked: boolean;
  action?: () => void;
  children?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

const BlockUserWrapper: React.FC<IBlockUserWrapperProps> = ({
  isBlocked,
  action,
  children,
  style,
}) => {
  if (!isBlocked) return <>{children}</>;

  return (
    <TouchableOpacity style={[{flex: 1}, style]} onPress={action}>
      <View style={{flex:1}} pointerEvents="none">{children}</View>
    </TouchableOpacity>
  );
};

export default BlockUserWrapper;
