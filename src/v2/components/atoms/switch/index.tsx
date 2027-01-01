// @flow
import * as React from 'react';
import {Animated, I18nManager, Pressable} from 'react-native';
import {useTheme} from 'src/Theme/useTheme';
import styles from './styles';
import ButtonBase from '../base/buttonBase';
import {useStyle} from 'src/Theme/useStyle';
import {SWITCH_SIZE, SWITCH_HORIZANTAL_ALIGN, SWITCH_TYPES} from './constants';
import View from '../view';

export type SwitchPosition =
  (typeof SWITCH_HORIZANTAL_ALIGN)[keyof typeof SWITCH_HORIZANTAL_ALIGN];

export type SwitchSize = (typeof SWITCH_SIZE)[keyof typeof SWITCH_SIZE];

export type SwitchType = (typeof SWITCH_TYPES)[keyof typeof SWITCH_TYPES];

export interface ISwitchBaseProps {
  type?: SwitchType;
  value: boolean;
  size?: SwitchSize;
  disabled?: boolean;
  children?: React.ReactNode;
  switchPosition?: 'start' | 'end';
  style?: any;
  onValueChange: (value: boolean) => void;
  skeleton?: boolean;
}

const SwitchBase: React.FC<ISwitchBaseProps> = ({
  type = 'primary',
  value,
  size = 'medium',
  disabled = false,
  children,
  switchPosition = 'end',
  style,
  onValueChange,
  skeleton,
}) => {
  const animationRef = React.useRef(new Animated.Value(0)).current;
  const viewstyle = useStyle(styles);

 

  React.useEffect(() => {
    Animated.timing(animationRef, {
      toValue: value ? 1 : 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
  }, [value]);

  // Get size config
  const sizeConfig = viewstyle[size];
  const animation = React.useMemo(() => {
    return I18nManager.isRTL ? [-2,  -sizeConfig.thumbOffset ] : [4, sizeConfig.thumbOffset];
  }, [sizeConfig]);

  // Determine state
  const getState = React.useCallback(() => {
    if (disabled) return 'disabled';
    return value ? 'active' : 'inactive';
  }, [value, disabled]);

  const currentState = getState();

  const handlePress = React.useCallback(() => {
    if (!disabled) {
      onValueChange(!value);
    }
  }, [disabled, value, onValueChange]);

  const getBackgroundColor = React.useCallback(() => {
    return {
      backgroundColor: animationRef.interpolate({
        inputRange: [0, 1],
        outputRange: [
          viewstyle[type][currentState](sizeConfig).backgroundColor,
          viewstyle[type][currentState](sizeConfig).closedBackground,
        ],
      }),
    };
  }, [value, disabled, currentState, sizeConfig]);

  const renderSwitchAtom = React.useMemo(
    () => (
      <Animated.View
        style={[
          viewstyle.switchContainer,
          viewstyle[type][currentState](sizeConfig),
          getBackgroundColor(),
        ]}>
        <Animated.View
          style={[
            viewstyle[type][currentState](sizeConfig).thumb,
            {
              transform: [
                {
                  translateX: animationRef.interpolate({
                    inputRange: [0, 1],
                    outputRange: animation,
                  }),
                },
              ],
            },
          ]}
        />
      </Animated.View>
    ),
    [currentState, sizeConfig, viewstyle, animationRef, getBackgroundColor]
  );

  return (
    <Pressable onPress={handlePress} disabled={disabled || skeleton}>
      <View
        style={[viewstyle.container, viewstyle[switchPosition], style]}
        skeleton={skeleton}>
        {children}

        {renderSwitchAtom}
      </View>
    </Pressable>
  );
};

export default React.memo(SwitchBase);
