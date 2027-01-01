import React, {useMemo} from 'react';
import {
  StyleProp,
  ViewStyle,
  ImageStyle,
  ImageResizeMode,
} from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import {useStyle} from 'src/Theme/useStyle';
import style from './styles';
import Icon from '../media/icon';
import Image, {ImageSourceType} from '../media/image';
import View from '../view';
import {
  AVATAR_SIZES,
  BADGE_ICON,
  BADGE_SIZES,
  BADGE_TYPE,
  ICON_SIZE,
} from './constants';
import Text from 'src/v2/components/atoms/text';
import {TextSize} from '../text';
import Flag from '../../molecules/flag';
import {Util} from 'urpay/utils/index';
import {useTheme} from 'src/Theme/useTheme';
import {SvgXml} from 'react-native-svg';

export type AvatarSize = (typeof AVATAR_SIZES)[keyof typeof AVATAR_SIZES];
export type BadgeSize = (typeof BADGE_SIZES)[keyof typeof BADGE_SIZES];

export interface IAvatarViewProps {
  imageName?: any;
  iconName?: string;
  iconInCenter?: boolean;
  /** Raw SVG XML string to render directly */
  svgXml?: string;
  badgeIconName?: string;
  badgeCountryCode?: string;
  placeholder?: string;
  text?: string;
  textColor?: string;
  textSize?: TextSize;
  sourceType?: ImageSourceType;
  fill?: string;
  /** Stroke color to apply to SVG (replaces existing stroke colors) */
  stroke?: string;
  size?: AvatarSize;
  badgeSize?: BadgeSize;
  onPress?: () => void;
  disabled?: boolean;
  backgroundColor?: string;
  style?: StyleProp<ViewStyle>;
  skeleton?: boolean;
  iconStyle?: StyleProp<ViewStyle> | StyleProp<ImageStyle>;
  imageResizeMode?: ImageResizeMode;
  resizeMode?: ImageResizeMode;
  withBorder?: boolean;
  withBgColor?: boolean;
  borderColor?: string;
}

const AvatarView: React.FC<IAvatarViewProps> = ({
  imageName,
  iconName,
  iconInCenter = true,
  svgXml,
  badgeIconName,
  badgeCountryCode,
  placeholder,
  text,
  textColor,
  textSize,
  sourceType,
  fill,
  stroke,
  size = 'medium',
  badgeSize = 'small',
  onPress,
  backgroundColor,
  disabled = false,
  style: customStyle,
  skeleton = false,
  iconStyle: iconStyleProp,
  imageResizeMode = 'cover',
  resizeMode,
  withBorder,
  borderColor,
  withBgColor = true,
}) => {
  const viewStyles = useStyle(style);
  const {AppStylesV2} = useTheme();
  const badgeStyle = viewStyles[badgeSize + BADGE_ICON];
  const internalStyle = useMemo(
    () => viewStyles[withBgColor ? size : ICON_SIZE[size]],
    [viewStyles, withBgColor, size]
  );

  const circleContainerStyle = React.useMemo(
    () => [
      viewStyles.circleContainer,
      viewStyles[size],
      withBorder && viewStyles.border,
      borderColor && {borderColor},
      withBgColor && {
        backgroundColor:
          backgroundColor ??
          (iconName
            ? AppStylesV2.background_light_accent
            : AppStylesV2.primary),
      },
    ],
    [viewStyles, size, backgroundColor, withBorder, withBgColor]
  );
  const iconStyle = useMemo(
    () => [viewStyles[size], iconStyleProp],
    [viewStyles, size, iconStyleProp]
  );
  const containerStyle = useMemo(
    () => [viewStyles.container, customStyle],
    [viewStyles.container, customStyle]
  );
  const renderBadge = React.useMemo(() => {
    return (
      <View
        style={[viewStyles.badgeContainer, viewStyles[badgeSize + BADGE_TYPE]]}>
        {badgeIconName ? (
          <Icon
            name={badgeIconName || ''}
            width={badgeStyle.width}
            height={badgeStyle.height}
          />
        ) : (
          <Flag countryIsoCode={badgeCountryCode || ''} size={16} type="flat" />
        )}
      </View>
    );
  }, [
    viewStyles,
    badgeSize,
    badgeIconName,
    badgeStyle.width,
    badgeStyle.height,
    badgeCountryCode,
  ]);

  const renderContent = React.useMemo(() => {
    if (imageName) {
      return (
        <Image
          name={imageName}
          style={iconStyle}
          resizeMode={imageResizeMode}
          placeholder={placeholder}
          sourceType={sourceType}
        />
      );
    } else if (svgXml) {
      // Apply stroke color replacement if provided
      const processedSvg = stroke
        ? svgXml.replace(/stroke="#[0-9a-fA-F]{6}"/g, `stroke="${stroke}"`)
        : svgXml;
      return (
        <SvgXml
          xml={processedSvg}
          width={internalStyle.width / (iconInCenter ? 2 : 1)}
          height={internalStyle.height / (iconInCenter ? 2 : 1)}
        />
      );
    } else if (text) {
      return (
        <Text
          label={Util.Functions.getFirstTwoInitials(text)}
          color={textColor || viewStyles.textColor}
          textSize={textSize || internalStyle.fontSize}
        />
      );
    } else if (iconName) {
      return (
        <Icon
          name={iconName}
          width={internalStyle.width / (iconInCenter ? 2 : 1)}
          height={internalStyle.height / (iconInCenter ? 2 : 1)}
          fill={fill || viewStyles.iconColor}
          stroke={stroke}
          resizeMode={resizeMode}
          style={iconStyle}
        />
      );
    } else {
      return (
        <Image
          name={imageName}
          style={iconStyle}
          resizeMode={imageResizeMode}
          placeholder={placeholder}
          sourceType={sourceType}
        />
      );
    }
  }, [imageName, svgXml, text, iconName, size, stroke]);

  return (
    <TouchableOpacity
      disabled={disabled || skeleton || !onPress}
      onPress={onPress}>
      <View style={viewStyles.mainContainer}>
        <View style={containerStyle} skeleton={skeleton}>
          <View style={circleContainerStyle}>{renderContent}</View>
        </View>
        {(badgeIconName || badgeCountryCode) && renderBadge}
      </View>
    </TouchableOpacity>
  );
};

export default React.memo(AvatarView);
