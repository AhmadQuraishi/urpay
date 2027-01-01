import React, { useMemo } from 'react';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import { useTheme } from 'src/Theme/useTheme';
import { useStyle } from 'src/Theme/useStyle';
import View from '../../atoms/view';
import Text from '../../atoms/text';
import Icon from 'src/components/IconsV2';
import AmountLabel from '../../atoms/amountLabel';
import AmountInput from '../amountInput';
import { t } from 'i18next';
import styles from './styles';
import { IPointsSwitcherProps } from './types';
import useController from './controller';
import Button from '../../atoms/button';
import { BUTTON_TYPES } from '../../atoms/button/constants';

const PointsSwitcher: React.FC<IPointsSwitcherProps> = ({
  initialPoints = '0',
  conversionRate,
  pointsBalance,
  onPointsChange,
  onAmountChange,
  onInputModeChange,
  disabled = false,
  style: customStyle,
}) => {
  const { AppStylesV2 } = useTheme();
  const style = useStyle(styles);

  const {
    inputMode,
    currentInputValue,
    convertedValue,
    onInputChange,
    toggleInputMode,
  } = useController(
    initialPoints,
    conversionRate,
    onPointsChange,
    onAmountChange,
    onInputModeChange
  );

  const containerStyle = useMemo(
    () => [style.container, customStyle],
    [style.container, customStyle]
  );

  const renderAmountInput = useMemo(() => {
    const currency = inputMode === 'POINTS' 
      ? ( t('AddMoney.TopUp3.Label1'))
      : 'SAR';
    
    return (
      <View style={style.inputWrapper}>
        <AmountInput
          initialValue={currentInputValue}
          onChangeText={onInputChange}
          currencySize='XXL'
          currency={currency}
          disabled={disabled}
          maxValue={inputMode === 'POINTS' ? pointsBalance : undefined}
        />
      </View>
    );
  }, [currentInputValue, onInputChange, inputMode, disabled, style]);

  const renderSwitcher = useMemo(() => {
    return (
      <View style={style.switcherContainer}>
        <View style={style.border} />
        <Button
          type={BUTTON_TYPES.ICON_BUTTON}
          onPress={toggleInputMode}
          disabled={disabled}
          iconName={'RefreshV2'}
          iconFill={disabled ? AppStylesV2.content_disabled : AppStylesV2.primary}
        />
        <View style={style.border} />
      </View>
    );
  }, [toggleInputMode, disabled, AppStylesV2, style]);

  const renderConvertedAmount = useMemo(() => {
    const currency = inputMode === 'POINTS' 
      ? 'SAR'
      : (t('AddMoney.TopUp3.Label1'));
    
    return (
      <View style={style.convertedContainer}>
        <AmountLabel
          amount={convertedValue}
          currency={currency}
          amountSize={'XXL'}
          currencySize={'M'}
          decimalSize={'M'}
          textColor={AppStylesV2.content_heading}
        />
      </View>
    );
  }, [convertedValue, inputMode, AppStylesV2, style]);


  return (
    <View style={containerStyle}>
      {renderAmountInput}
      {renderSwitcher}
      {renderConvertedAmount}
    </View>
  );
};

export default React.memo(PointsSwitcher);
