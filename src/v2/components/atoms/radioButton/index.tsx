import * as React from 'react';
import Icon from '../media/icon';
import {useStyle} from 'src/Theme/useStyle';
import {style} from './styles';
import {View} from 'react-native';
import Text, {LabelTranslationType} from '../text';
import RadioBase, {IRadioBaseProps} from '../radioBase';
import Avatar, {IAvatarViewProps} from '../avatar';
import {IAmountLabelProps} from '../amountLabel';
import AmountLabel from '../amountLabel';
import {useTheme} from 'src/Theme/useTheme';

interface IRadioButtonProps extends IRadioBaseProps {
  label?: LabelTranslationType;
  amount?: IAmountLabelProps;
  iconName?: string;
  iconColor?: string;
  avatar?: IAvatarViewProps;
  skeleton?: boolean;
  withRadius?: boolean;
  withBorder?: boolean;
}

const RadioButton: React.FC<IRadioButtonProps> = ({
  id,
  type = 'primary',
  selected,
  onSelect,
  size = 'medium',
  disabled = false,
  label,
  radioPosition,
  iconName,
  iconColor,
  avatar,
  style: customStyle,
  skeleton = false,
  showSelectionBackground,
  withRadius,
  withBorder,
  amount,
}) => {
  const {AppStylesV2} = useTheme();
  const viewStyles = useStyle(style);

  const combinedStyle = React.useMemo(() => {
    return [
      withRadius && viewStyles.withRadius,
      viewStyles.container,
      withBorder && !selected && viewStyles.withBorder,
      customStyle,
    ];
  }, [customStyle, selected, viewStyles, withRadius, withBorder]);

  return (
    <RadioBase
      skeleton={skeleton}
      id={id}
      selected={selected}
      onSelect={onSelect}
      disabled={disabled}
      radioPosition={radioPosition}
      size={size}
      type={type}
      showSelectionBackground={showSelectionBackground}
      style={combinedStyle}>
      <View style={viewStyles.mainContainer}>
        {avatar && <Avatar {...avatar} />}
        {iconName && (
          <Icon name={iconName} height={24} width={24} fill={iconColor} />
        )}
        {label && <Text label={label} textSize={'S'} />}
        {amount && (
          <AmountLabel
            amountSize={'S'}
            currencySize={'S'}
            decimalSize={'XS'}
            textColor={AppStylesV2.content_heading}
            {...amount}
          />
        )}
      </View>
    </RadioBase>
  );
};

export default React.memo(RadioButton);
