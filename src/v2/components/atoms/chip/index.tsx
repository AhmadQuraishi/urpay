import React, {useCallback, useMemo} from 'react';
import {StyleProp, ViewStyle, Image, View, ImageStyle} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import style from './styles';
import Text, {LabelTranslationType} from '../../atoms/text';
import ButtonBase from '../base/buttonBase';
import Icon from '../../atoms/media/icon';
import {CHIP_STATUS} from './constants';
import {SvgUri} from 'react-native-svg';
import AmountLabel, {IAmountLabelProps} from '../amountLabel';
import {analytics} from 'src/analytics';
import {getSafeAnalyticsLabel} from 'src/analytics/utils';

export interface IChipProps {
  label?: LabelTranslationType;
  amountLabelProps?: IAmountLabelProps;
  selected?: boolean;
  count?: number;
  onPress?: () => void;
  imageStyle?: StyleProp<ImageStyle>;
  imageContainerStyle?: StyleProp<ViewStyle>;
  selectedIcon?: {
    iconName?: string;
    iconColor?: string;
    imageUrl?: string;
    withTintColor?: boolean;
  };
  unSelectedIcon?: {
    iconName?: string;
    iconColor?: string;
    imageUrl?: string;
    withTintColor?: boolean;
  };
  disabled?: boolean;
  skeleton?: boolean;
  style?: StyleProp<ViewStyle>;
  analyticsLabel?: LabelTranslationType;
}

const Chip: React.FC<IChipProps> = ({
  label,
  count,
  selectedIcon,
  unSelectedIcon,
  selected = false,
  disabled = false,
  onPress,
  skeleton,
  style: customStyle,
  imageStyle,
  imageContainerStyle,
  amountLabelProps = undefined,
  analyticsLabel,
}) => {
  const styles = useStyle(style);

  const chipType = selected ? CHIP_STATUS.SELECTED : CHIP_STATUS.UNSELECTED;

  const containerStyle = useMemo(
    () => [styles.mainContainer, styles[chipType], customStyle],
    [styles, chipType, customStyle]
  );

  const renderIcon = useCallback(() => {
    const currentIcon = selected
      ? selectedIcon
      : unSelectedIcon ?? selectedIcon;

    if (!currentIcon) return null;

    // Render image from URL if imageUrl is provided and valid
    if (
      currentIcon.imageUrl &&
      typeof currentIcon.imageUrl === 'string' &&
      currentIcon.imageUrl.length > 0
    ) {
      try {
        // Check if it's an SVG URL
        const isSvg = currentIcon.imageUrl.toLowerCase().includes('.svg');

        // Determine the color to use: icon color, chip type color, or fallback
        const iconTintColor = (currentIcon?.withTintColor ?? true) ? currentIcon.iconColor || styles[chipType].color : undefined;
        const compinedImageContainerStyle = useMemo(
          () => [styles.imageContainer, imageContainerStyle],
          [styles.imageContainer, imageContainerStyle]
        );
        const compinedImageStyle = useMemo(
          () => [
            styles.image,
            selected && styles.selectedImageBorder,
            imageStyle,
          ],
          [styles.image, imageStyle, selected, styles.selectedImageBorder]
        );
        if (isSvg) {
          return (
            <SvgUri
              uri={currentIcon.imageUrl}
              width={16}
              height={16}
              fill={iconTintColor} // Apply color to SVG
            />
          );
        } else {
          // For non-SVG images (PNG, JPG), use advanced tinting with overlay
          return (
            <View style={compinedImageContainerStyle}>
              <Image
                source={{uri: currentIcon.imageUrl}}
                style={[
                  {
                    tintColor: iconTintColor, // Primary tinting method
                  },
                  compinedImageStyle,
                ]}
                resizeMode="contain"
              />
              {/* Fallback overlay for better color control if tintColor doesn't work well */}
              {iconTintColor && (
                <View
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: iconTintColor,
                    opacity: 0, // Set to 0.3-0.5 if tintColor doesn't work
                  }}
                />
              )}
            </View>
          );
        }
      } catch (error) {
        console.error('Error rendering chip icon:', error);
        return null;
      }
    }

    // Render local icon if iconName is provided
    if (currentIcon.iconName) {
      return (
        <Icon
          name={currentIcon.iconName}
          fill={currentIcon.iconColor ?? styles[chipType].color}
          height={16}
          width={16}
        />
      );
    }

    return null;
  },[selected, selectedIcon, unSelectedIcon, styles, chipType, imageStyle, imageContainerStyle]);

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
      action={handlePress}
      disabled={disabled}
      skeleton={skeleton}
      style={skeleton? styles.skeletonPlaceHolder : containerStyle}
      >
      {renderIcon()}
       {label && !amountLabelProps && (
        <Text label={label} weight='bold' textSize={label === '﷼' ? 'M': 'XS'} color={styles[chipType].color}
        lineHeight={14}
        />
      )}
      {amountLabelProps && (
        <AmountLabel {...amountLabelProps} textColor={styles[chipType].color} />
      )}
      {count !== undefined && count !== null && (
        <>
          <Text label=" • " textSize="XS" color={styles[chipType].color} />
          <Text
            label={`${count}`}
            textSize="XS"
            color={styles[chipType].color}
          />
        </>
      )}
    </ButtonBase>
  );
};

export default React.memo(Chip);
