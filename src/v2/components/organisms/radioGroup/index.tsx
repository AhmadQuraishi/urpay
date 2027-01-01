// @flow
import * as React from 'react';
import {StyleProp, View, ViewStyle} from 'react-native';
import RadioButton from '../../atoms/radioButton';
import {RadioSize, RadioButtonHorizontalAlign} from '../../atoms/radioBase';
import {LabelTranslationType} from '../../atoms/text';

import {styles} from './styles';
import {useStyle} from 'src/Theme/useStyle';
import {IAvatarViewProps} from '../../atoms/avatar';
import {IAmountLabelProps} from 'src/v2/components/atoms/amountLabel';

export interface RadioOption {
  value: any;
  label?: LabelTranslationType;
  disabled?: boolean;
  iconName?: string;
  iconColor?: string;
  avatar?: IAvatarViewProps;
  amount?: IAmountLabelProps;
}

export interface RadioGroupProps {
  options: RadioOption[];
  value?: string;
  onValueChange: (value: string) => void;

  size?: RadioSize;
  radioStyle?: StyleProp<ViewStyle> | undefined;
  spacing?: number;
  style?: StyleProp<ViewStyle> | undefined;
  radioPosition?: RadioButtonHorizontalAlign;
  showSelectionBackground?: boolean;
  skeleton?: boolean;
  withRadius?: boolean;
  withBorder?: boolean;
}

export const RadioGroup: React.FC<RadioGroupProps> = ({
  options,
  value,
  onValueChange,
  size = 'medium',
  style,
  radioPosition,
  showSelectionBackground,
  skeleton,
  withRadius,
  withBorder,
}) => {
  const radioGroupStyle = useStyle(styles);
  return (
    <View style={[radioGroupStyle.container, style]}>
      {options.map((option) => (
        <View key={option.value} style={radioGroupStyle.radioItem}>
          <RadioButton
            withRadius={withRadius}
            withBorder={withBorder}
            skeleton={skeleton}
            id={option.value}
            selected={value === option.value}
            label={option.label}
            iconName={option.iconName}
            iconColor={option.iconColor}
            avatar={option.avatar}
            amount={option.amount}
            onSelect={onValueChange}
            showSelectionBackground={showSelectionBackground}
            size={size}
            disabled={option.disabled}
            radioPosition={radioPosition}
          />
        </View>
      ))}
    </View>
  );
};
