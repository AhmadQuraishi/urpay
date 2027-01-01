import React, { useEffect } from 'react';
import { StyleProp, ViewStyle, View } from 'react-native';
import ScreenWithScroll from '../screenWithScroll';
import Title from 'src/v2/components/atoms/title';
import SubTitle from 'src/v2/components/atoms/subTitle';
import Card from 'src/v2/components/atoms/card';
import Button from 'src/v2/components/atoms/button';
import { LabelTranslationType } from 'src/v2/components/atoms/text';
import Image, { ImageSourceType } from 'src/v2/components/atoms/media/image';
import SuccessScreenWithDivider from './components/successScreenWithDivider';
import SuccessIcon from './components/successIcon';
import style from './style';
import AdBannerGroup from 'src/v2/components/organisms/adBannerGroup';
import { useController } from './useController';


export interface IScreenWithSuccessProps {
  // Content props
  titleLabel?: LabelTranslationType;
  messageLabel?: LabelTranslationType;
  secondaryButton?: {
    label?: LabelTranslationType;
    onPress?: () => void;
    loading?: boolean;
  };
  primaryButton: {
    label?: LabelTranslationType;
    onPress?: () => void;
    onCustomPress?: () => void;
    loading?: boolean;
  };
  // Icon props
  isLottie?: boolean;
  iconSize?: { width: number; height: number };
  // Action props
  loading?: boolean;

  // Styling
  style?: StyleProp<ViewStyle>;
  cardStyle?: StyleProp<ViewStyle>;

  // Children for additional content
  children?: React.ReactNode;
  screenStyle?: {
    style?: StyleProp<ViewStyle>;
    contentStyle?: StyleProp<ViewStyle>;
  };
  withDivider?: boolean;
  dividerOffsetY?: number;
  /**
   * Opt-in compact layout: sizes the ticket card to its content instead of
   * filling the screen. Default false keeps every other success screen unchanged.
   */
  fitContent?: boolean;
  /**
   * Opt-in tighter vertical spacing (icon/title margins + fit padding). Default
   * false keeps every other success screen unchanged.
   */
  compact?: boolean;
  /**
   * Opt-in tighter vertical spacing (icon/message margins + fit card padding).
   * Default false keeps every other success screen unchanged.
   */
  tight?: boolean;
  ignoreDidGoBackShit?: boolean;
  screenName?: string;
}

const ScreenWithSuccess: React.FC<IScreenWithSuccessProps> = ({
  titleLabel = 'SuccessMsg.Title',
  messageLabel,
  secondaryButton,
  primaryButton,
  iconSize,
  loading = false,
  style,
  cardStyle,
  children,
  screenStyle,
  withDivider = false,
  dividerOffsetY,
  fitContent = false,
  compact = false,
  tight = false,
  ignoreDidGoBackShit = false,
  screenName,
}) => {
  const {
    viewStyle,
    adScreenName,
    adMarginSize,
    isKid,
    containerStyle,
    successCardStyle,
    handlePrimaryButtonPress,
  } = useController({
    primaryButton,
    style,
    cardStyle,
    screenStyle,
    ignoreDidGoBackShit,
    screenName,
  });

  const adBanner = (
    <AdBannerGroup marginSize={adMarginSize} screenName={adScreenName} />
  );

  if (withDivider) {
    return (
      <SuccessScreenWithDivider
        {...{
          titleLabel,
          messageLabel,
          secondaryButton,
          primaryButton: {
            ...primaryButton,
            onPress: handlePrimaryButtonPress,
          },
          iconSize,
          loading,
          style,
          cardStyle,
          children,
          adBanner,
          screenStyle,
          dividerOffsetY: dividerOffsetY,
          fitContent,
          compact,
          tight,
        }}
      />
    );
  }

  return (
    <ScreenWithScroll
      enableBounce={false}
      footerProps={{ style: viewStyle.footerStyle }}
      {...screenStyle}
      style={containerStyle}
      headerProps={{
        type: 'action',
      }}
      backgroundProps={{
        lottieProps: {
          name: !isKid && viewStyle.isDark ? 'DarkBackground' : 'LightBackground',
        },
      }}
    >
      <View style={viewStyle.cardContainer}>
        <Card style={successCardStyle}>
          <View style={viewStyle.contentContainer}>
            {/* Thumbs up icon */}
            <View style={viewStyle.iconContainer}>
              <SuccessIcon iconSize={iconSize} />
            </View>

            {/* Title */}
            {titleLabel && (
              <Title
                textSize="XXL"
                label={titleLabel}
                align="center"
                style={viewStyle.title}
              />
            )}
            {/* Message */}
            {messageLabel && (
              <SubTitle
                textSize="M"
                label={messageLabel}
                align="center"
                style={viewStyle.message}
              />
            )}

            {children}
          </View>
          {adBanner}
          <View style={viewStyle.buttonContainer}>
            {secondaryButton && (
              <Button
                appearance="button_large"
                type="secondary_default"
                label={secondaryButton.label}
                onPress={secondaryButton.onPress}
                loading={secondaryButton.loading}
                style={viewStyle.buttonsStyle}
              />
            )}
            <Button
              appearance="button_large"
              type="primary_default"
              label={primaryButton.label}
              onPress={handlePrimaryButtonPress}
              loading={loading}
              style={viewStyle.buttonsStyle}
            />
          </View>
        </Card>
      </View>
    </ScreenWithScroll>
  );
};

export default React.memo(ScreenWithSuccess);
