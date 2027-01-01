import React, { useCallback } from 'react';
import { useStyle } from 'src/Theme/useStyle';
import styles from './styles';
import Text, { LabelTranslationType } from '../../atoms/text';
import ButtonBase from '../base/buttonBase';
import Icon from '../../atoms/media/icon';
import { BUTTON_APPEARANCE, BUTTON_TYPES, ICON_POSITION } from './constants';
import Loader from '../../atoms/loader';
import { StyleProp, View, ViewStyle } from 'react-native';
import AmountLabel from '../amountLabel';
import { analytics } from 'src/analytics';
import {getSafeAnalyticsLabel} from 'src/analytics/utils';

export type ButtonType = (typeof BUTTON_TYPES)[keyof typeof BUTTON_TYPES];
type ButtonAppearance =
  (typeof BUTTON_APPEARANCE)[keyof typeof BUTTON_APPEARANCE];

type IconPosition = keyof typeof ICON_POSITION;

export interface IButtonProps {
  type?: ButtonType;
  appearance?: ButtonAppearance;
  label?: LabelTranslationType;
  iconName?: string;
  iconFill?: string;
  /** Stroke color, for stroke-drawn icons that `iconFill` cannot tint */
  iconStroke?: string;
  disabled?: boolean;
  loading?: boolean;
  expandedIcon?: boolean;
  iconSize?: number;
  iconPosition?: IconPosition;
  style?: StyleProp<ViewStyle>;
  iconStyle?: StyleProp<ViewStyle>;
  onPress?: () => void | Promise<void>;
  skeleton?: boolean;
  amount?: {
    value: number;
    currency?: string;
    textColor?: string;
  };
  analyticsLabel?: LabelTranslationType;
}

const Button: React.FC<IButtonProps> = ({
  type = BUTTON_TYPES.PRIMARY_DEFAULT,
  appearance = BUTTON_APPEARANCE.SMALL,
  disabled = false,
  label,
  onPress,
  iconName,
  iconFill,
  iconStroke,
  iconPosition = 'START',
  loading = false,
  expandedIcon = false,
  iconSize,
  style,
  skeleton = false,
  amount,
  iconStyle,
  analyticsLabel,
}) => {
  const viewStyles = useStyle(styles);
  const isIcon = iconName && !label;


  const handlePress = useCallback(() => {
    if (!onPress) {
      return;
    }
    
    const resolvedLabel = getSafeAnalyticsLabel(analyticsLabel, label);
    if (resolvedLabel) {
      analytics.onButtonPress(resolvedLabel);
    }

    return onPress();
  }, [analyticsLabel, label, onPress]);

  return (
    <ButtonBase
      skeleton={skeleton}
      action={handlePress}
      disabled={disabled || loading || skeleton}
      style={[
        viewStyles.mainContainer,
        isIcon && !expandedIcon ? viewStyles.iconStyle : undefined,
        viewStyles[appearance],
        viewStyles[disabled ? BUTTON_TYPES.PRIMARY_DISABLED : type],
        { flexDirection: ICON_POSITION[iconPosition] },
        style,
      ]}>
      <>
        {loading ? (
          <Loader size="small" />
        ) : (
          <>
            {iconName && (
              <Icon
                name={iconName}
                style={iconStyle}
                fill={iconFill || viewStyles[disabled ? BUTTON_TYPES.PRIMARY_DISABLED : type].color}
                stroke={iconStroke}
                width={iconSize || viewStyles[appearance].icon.width}
                height={iconSize || viewStyles[appearance].icon.height}
              />
            )}

            {(label || amount) && (
              <View style={viewStyles.textAndAmountContainer}>
                {label && (
                  <Text
                    label={label}
                    textSize={viewStyles[appearance].font}
                    color={viewStyles[type].color}
                    lineHeight={viewStyles[appearance].lineHeight}
                    align='center'
                  />
                )}
                {amount && amount.value > 0 && (
                  <AmountLabel
                    amount={amount.value}
                    currency={amount.currency}
                    textColor={viewStyles[type].color}
                    amountSize={'M'}
                    currencySize={'M'}
                    decimalSize={'XS'}
                  />
                )}
              </View>
            )}
          </>
        )}
      </>
    </ButtonBase>
  );
};

export default React.memo(Button);
