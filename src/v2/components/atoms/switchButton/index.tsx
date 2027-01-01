// @flow
import * as React from 'react';
import { View } from 'react-native';

import SwitchBase, { ISwitchBaseProps } from '../../atoms/switch';
import Icon from '../../atoms/media/icon';
import Title from '../../atoms/title';

import { useStyle } from 'src/Theme/useStyle';
import style from './styles';
import { LabelTranslationType } from '../text';
import { TextSize } from '../text';
import SubTitle from '../subTitle';
import { AppStylesV2 } from 'src/AppV2.style';

interface ISwitchButtonProps extends ISwitchBaseProps {
  label?: LabelTranslationType;
  subLabel?: LabelTranslationType;
  iconName?: string;
  iconColor?: string;
  textSize?: TextSize;
  subLebelSize?: TextSize;
  subTitleColor?: string;
  skeleton?: boolean;
  backgroundColor?: string;
  field?: any;
  form?: any;
}

const SwitchButton: React.FC<ISwitchButtonProps> = ({
  type = 'primary',
  value,
  onValueChange,
  size = 'medium',
  disabled = false,
  label,
  subLabel,
  switchPosition,
  iconName,
  iconColor,
  textSize = 'M',
  subLebelSize = 'S',
  style: customStyle,
  subTitleColor,
  skeleton,
  backgroundColor,
  field,
  form,
}) => {
  const viewStyles = useStyle(style);

  const name = field?.name;
  const isFormikField = !!(form && name);

  const fieldValue = value ?? (isFormikField ? field?.value : value);

  const handleChange = React.useCallback(
    (newValue: boolean) => {
      if (isFormikField) {
        form.setFieldValue(name!, newValue);
        form.setFieldTouched(name!, true);
      }
      if (typeof onValueChange === 'function') {
        onValueChange?.(newValue);
      }
    },
    [form, isFormikField, name, onValueChange]
  );

  const combindedStyles = React.useMemo(() => {
    return [
      viewStyles.iconStyle,
      {
        backgroundColor: disabled
          ? AppStylesV2.background_disabled
          : backgroundColor,
      },
    ];
  }, [backgroundColor, viewStyles.iconStyle, disabled]);

  return (
    <SwitchBase
      skeleton={skeleton}
      type={type}
      value={fieldValue}
      onValueChange={handleChange}
      disabled={disabled}
      switchPosition={switchPosition}
      size={size}
      style={customStyle}>
      <View style={viewStyles.mainContainer}>
        {iconName && (
          <View style={combindedStyles}>
            <Icon
              name={iconName}
              height={18}
              width={18}
              fill={disabled ? AppStylesV2.content_disabled : iconColor}
            />
          </View>
        )}
        <View style={viewStyles.labelContainer}>
          {label && (
            <Title
              label={label}
              textSize={textSize}
              color={disabled ? AppStylesV2.content_disabled : undefined}
            />
          )}
          {subLabel && (
            <SubTitle
              label={subLabel}
              textSize={subLebelSize}
              color={disabled ? AppStylesV2.content_disabled : subTitleColor}
            />
          )}
        </View>
      </View>
    </SwitchBase>
  );
};

export default React.memo(SwitchButton);
