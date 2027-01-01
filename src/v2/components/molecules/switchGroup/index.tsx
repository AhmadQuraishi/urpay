// @flow
import * as React from 'react';
import {StyleProp, View, ViewStyle} from 'react-native';
import style from './styles';
import {SwitchPosition, SwitchSize} from '../../atoms/switch';
import {useStyle} from 'src/Theme/useStyle';
import SwitchButton from '../../atoms/switchButton';
import {LabelTranslationType} from '../../atoms/text';

export interface SwitchOption {
  value: string;
  label: LabelTranslationType;
  subLabel?: LabelTranslationType;
  disabled?: boolean;
  iconName?: string;
  iconColor?: string;
}

export interface SwitchGroupProps {
  options: SwitchOption[];
  values?: Record<string, boolean>;
  onValuesChange: (values: Record<string, boolean>) => void;
  size?: SwitchSize;
  spacing?: number;
  customStyle?: StyleProp<ViewStyle> | undefined;
  switchPosition?: SwitchPosition;
}

const SwitchGroup: React.FC<SwitchGroupProps> = ({
  options,
  values = {},
  onValuesChange,
  size = 'medium',
  customStyle,
  switchPosition,
}) => {
  const styles = useStyle(style);
  const combinedStyle = React.useMemo(
    () => [styles.container, customStyle],
    [styles.container, customStyle]
  );
  const handleValueChange = React.useCallback(
    (id: string, value: boolean) => {
      const newValues = {
        ...values,
        [id]: value,
      };
      onValuesChange(newValues);
    },
    [values, onValuesChange]
  );

  return (
    <View style={combinedStyle}>
      {options.map((option) => (
        <View key={option.value} style={styles.switchItem}>
          <SwitchButton
            value={values[option.value] || false}
            label={option.label}
            subLabel={option.subLabel}
            iconName={option.iconName}
            iconColor={option.iconColor}
            onValueChange={(value) => handleValueChange(option.value, value)}
            size={size}
            disabled={option.disabled}
            switchPosition={switchPosition}
          />
        </View>
      ))}
    </View>
  );
};
export default React.memo(SwitchGroup);
