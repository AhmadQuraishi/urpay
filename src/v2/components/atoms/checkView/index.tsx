import * as React from 'react';
import {Animated, StyleProp, ViewStyle} from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import Icon from '../media/icon';
import {
  CHECKBOX_POS,
  CHECKBOX_SIZE,
  CHECKBOX_STATE,
  CHECKBOX_TYPE,
} from './constants';
import View from '../view';
type CheckBoxType = (typeof CHECKBOX_TYPE)[keyof typeof CHECKBOX_TYPE];
type CheckBoxSize = (typeof CHECKBOX_SIZE)[keyof typeof CHECKBOX_SIZE];
type CheckboxPos = (typeof CHECKBOX_POS)[keyof typeof CHECKBOX_POS];

export interface ICheckViewProps {
  type?: CheckBoxType;
  size?: CheckBoxSize;
  position?: CheckboxPos;
  checked: boolean;
  disabled?: boolean;
  iconName?: string;
  onChange?: (value: boolean) => void;
  children?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  skeleton?: boolean;
}

const CheckView: React.FC<ICheckViewProps> = ({
  type = CHECKBOX_TYPE.DEFAULT,
  size = CHECKBOX_SIZE.LARGE,
  position = CHECKBOX_POS.PRIMARY,
  checked,
  disabled,
  iconName = 'TickMark',
  onChange,
  children,
  style,
  skeleton,
}) => {
  const viewStyle = useStyle(styles);
  const animation = React.useRef(new Animated.Value(0)).current;

  const toggle = React.useCallback(() => {
    onChange?.(!checked);
  }, [checked, onChange]);

  React.useEffect(() => {
    Animated.spring(animation, {
      toValue: checked ? 1 : 0,
      useNativeDriver: true,
    }).start();
  }, [animation, checked]);

  const checkboxStyle = disabled
    ? checked
      ? viewStyle.disabledCheck
      : viewStyle.disabledUnCheck
    : viewStyle[
        `${type}_${checked ? CHECKBOX_STATE.CHECKED : CHECKBOX_STATE.UNCHECKED}`
      ];

  const iconFillColor = viewStyle[type]?.color;

  const boxSize = viewStyle[size]?.size ?? 24;

  const viewStyleCombined = React.useMemo(() => {
    return [
      viewStyle.container,
      viewStyle[`container_${position}`],
      viewStyle[`container_${position}_${checked ? 'checked' : 'unchecked'}`],
      style,
    ];
  }, [viewStyle, position, checked, style]);

  return (
    <TouchableOpacity
      onPress={toggle}
      disabled={disabled}
      activeOpacity={0.8}
      style={viewStyleCombined}>
      <View skeleton={skeleton}>
        <View
          style={[
            viewStyle.box,
            {width: boxSize, height: boxSize},
            checkboxStyle,
            viewStyle[size],
          ]}>
          {checked && (
            <Animated.View style={{transform: [{scale: animation}]}}>
              <Icon
                name={iconName}
                fill={iconFillColor}
                width={boxSize * 0.6}
                height={boxSize * 0.6}
              />
            </Animated.View>
          )}
        </View>
      </View>
      {children}
    </TouchableOpacity>
  );
};

export default React.memo(CheckView);
