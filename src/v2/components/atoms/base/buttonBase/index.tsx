import React, { useEffect, useMemo, useRef } from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import { debounce } from 'lodash';
import { Util } from 'urpay/utils';
import { useStyle } from 'src/Theme/useStyle';
import styles from './styles';
import View from '../../view';
import TouchableOpacity from '../../touchableOpacity';

interface IButtonProps {
  disabled?: boolean;
  action?: () => void;
  style?: StyleProp<ViewStyle>;
  children: React.ReactNode;
  skeleton?: boolean;
}

const ButtonBase: React.FC<IButtonProps> = ({
  children,
  disabled = false,
  style,
  action,
  skeleton = false,
}) => {
  const actionRef = useRef(action);
  const buttonStyle = useStyle(styles);
  const viewStyle = useMemo(
    () => [buttonStyle.mainContainer, style],
    [buttonStyle, style]
  );

  actionRef.current = action;

  const onPress = useMemo(
    () =>
      debounce(() => actionRef.current?.(), Util.Constants.BUTTON_TIMEOUT, {
        leading: true,
        trailing: false,
      }),
    []
  );

  useEffect(() => () => onPress.cancel(), [onPress]);

  if (skeleton) {
    return (
      <View skeleton={true}>
        <View style={viewStyle}>{children}</View>
      </View>
    );
  }

  return (
    <TouchableOpacity onPress={onPress} disabled={disabled} style={viewStyle}>
      {children}
    </TouchableOpacity>
  );
};

export default React.memo(ButtonBase);
