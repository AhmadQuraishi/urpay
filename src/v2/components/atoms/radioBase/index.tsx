// @flow
import * as React from 'react';
import { Animated, StyleProp, ViewStyle } from 'react-native';
import styles from './styles';
import ButtonBase from '../base/buttonBase';
import { useStyle } from 'src/Theme/useStyle';
import { RADIO_SIZE, RADIO_HORIZANTAL_ALIGN, RADIO_TYPES } from './constants';
import View from '../view';

export type RadioButtonHorizontalAlign =
  (typeof RADIO_HORIZANTAL_ALIGN)[keyof typeof RADIO_HORIZANTAL_ALIGN];

export type RadioSize = (typeof RADIO_SIZE)[keyof typeof RADIO_SIZE];

export type RadioType = (typeof RADIO_TYPES)[keyof typeof RADIO_TYPES];

export interface IRadioBaseProps {
  id: any;
  type?: RadioType;
  selected: boolean;
  size?: RadioSize;
  disabled?: boolean;
  children?: React.ReactNode;
  radioPosition?: RadioButtonHorizontalAlign;
  showSelectionBackground?: boolean;
  style?: StyleProp<ViewStyle> | undefined;
  onSelect: (value: any) => void;
  skeleton?: boolean;
}

const RadioBase: React.FC<IRadioBaseProps> = ({
  id,
  type = 'primary',
  selected,
  size = 'medium',
  disabled = false,
  children,
  radioPosition = 'end',
  showSelectionBackground = false,
  style,
  onSelect,
  skeleton = false,
}) => {
  const animationRef = React.useRef(new Animated.Value(0)).current;
  const viewStyle = useStyle(styles);

  React.useEffect(() => {
    Animated.spring(animationRef, {
      toValue: selected ? 1 : 0,
      useNativeDriver: true,
      tension: 100,
      friction: 8,
    }).start();
  }, [selected]);

  // Get size config
  const sizeConfig = viewStyle[size];

  // Determine state
  const getState = React.useCallback(() => {
    if (disabled) return selected ? 'disabled-selected' : 'disabled';
    return selected ? 'selected' : 'unselected';
  }, [selected, type]);

  const currentState = getState();
  const handlePress = React.useCallback(() => {
    if (!disabled) {
      onSelect?.(id);
    }
  }, [disabled]);

  const renderRadioCircle = React.useMemo(
    () => (
      <View
        style={[
          viewStyle.radioContainer,
          viewStyle[type][currentState](sizeConfig),
        ]}>
        <Animated.View
          style={[
            viewStyle[type][currentState](sizeConfig).inner,
            {
              transform: [{ scale: animationRef }],
            },
          ]}
        />
      </View>
    ),
    [currentState, sizeConfig, viewStyle, animationRef]
  );

  return (
    <ButtonBase skeleton={skeleton} action={handlePress} disabled={disabled}>
      <View style={[
        showSelectionBackground ? viewStyle.containerWithSelectionBackground :
          viewStyle.container,
        viewStyle[radioPosition],
        style,
        (selected && showSelectionBackground) ? viewStyle.selectedContainer : {}
        ]}
        >
        {children}
        {renderRadioCircle}
      </View>
    </ButtonBase>
  );
};

export default React.memo(RadioBase);
