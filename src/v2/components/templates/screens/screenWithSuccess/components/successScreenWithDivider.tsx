import React, { useState, useMemo } from 'react';
import { View } from 'react-native';
import { useStyle } from 'src/Theme/useStyle';
import ScreenWithScroll from '../../screenWithScroll';
import Title from 'src/v2/components/atoms/title';
import SubTitle from 'src/v2/components/atoms/subTitle';
import styles from '../style';
import Button from 'src/v2/components/atoms/button';
import SuccessIcon from './successIcon';
import { getScreenHight, getScreenWidth } from 'urpay/utils/dimensionsUtil';
import TicketMask from './ticketMask';
import { IScreenWithSuccessProps } from '..';
import { useTheme } from 'src/Theme/useTheme';

const SuccessScreenWithDivider: React.FC<
  IScreenWithSuccessProps & { adBanner?: React.ReactNode }
> = ({
  titleLabel = 'SuccessMsg.Title',
  messageLabel,
  secondaryButton,
  primaryButton,
  iconSize,
  loading = false,
  style,
  children,
  adBanner,
  screenStyle,
  dividerOffsetY = 200,
  fitContent = false,
  compact = false,
  tight = false,
}) => {
  const viewStyle = useStyle(styles);
  const { AppStylesV2 } = useTheme();
  const containerStyle = useMemo(
    () => [viewStyle.container, style, screenStyle?.style],
    [viewStyle.container, style, screenStyle?.style]
  );

  const width = getScreenWidth() - 32;
  const [contentHeight, setContentHeight] = useState<number | null>(getScreenHight(70));

  // Measure the content height dynamically
  const onContentLayout = (event: any) => {
    const { height } = event.nativeEvent.layout;
    if (height && contentHeight !== height) {
      setContentHeight(height + dividerOffsetY + 100);
    }
  };

  // Compact mode: size the card to the FULL measured content so the ticket
  // renders as a centered card instead of filling the whole screen.
  const onFullContentLayout = (event: any) => {
    const { height } = event.nativeEvent.layout;
    const next = height + 32;
    if (height && contentHeight !== next) {
      setContentHeight(next);
    }
  };

  // Shared content for both the compact (fit) and full-screen layouts.
  // - `innerOnLayout` measures children+buttons only (full-screen mode).
  const renderContent = (innerOnLayout?: (event: any) => void) => (
    <>
      <View
        style={[
          viewStyle.iconContainer,
          compact && viewStyle.iconContainerCompact,
          tight && viewStyle.iconContainerTight,
        ]}>
        <SuccessIcon iconSize={iconSize} />
      </View>

      {titleLabel && (
        <Title
          textSize="XXL"
          label={titleLabel}
          align="center"
          style={[viewStyle.title, compact && viewStyle.titleCompact]}
        />
      )}

      {messageLabel && (
        <SubTitle
          textSize="M"
          label={messageLabel}
          align="center"
          style={[viewStyle.message, tight && viewStyle.messageTight]}
        />
      )}

      <View style={{ width: width - 32 }} onLayout={innerOnLayout}>
        {children}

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
            onPress={primaryButton.onPress}
            loading={loading}
            style={viewStyle.buttonsStyle}
          />
        </View>
      </View>
    </>
  );

  return (
    <ScreenWithScroll
      enableBounce={false}
      footerProps={{ style: viewStyle.footerStyle }}
      {...screenStyle}
      style={containerStyle}
      headerProps={{
        type: 'action',
      }}
      backgroundProps={
        {
          lottieProps: {
            name: viewStyle.isDark ? 'DarkBackground' : 'LightBackground',
            withGradient: true,
          },
        }
      }>

      {contentHeight && (
        fitContent ? (
          <View style={viewStyle.fitOuter}>
            <TicketMask
              fit
              cutY={dividerOffsetY}
              height={contentHeight}
              width={width}
              fill={viewStyle.mask.color}
              dotColor={AppStylesV2.dusty_Gray}>
              <View
                style={[
                  viewStyle.fitWrapper,
                  compact && viewStyle.fitWrapperCompact,
                  tight && viewStyle.fitWrapperTight,
                ]}
                onLayout={onFullContentLayout}>
                {renderContent()}
              </View>
            </TicketMask>
          </View>
        ) : (
          <>
            <TicketMask
              cutY={dividerOffsetY}
              height={contentHeight}
              width={width}
              fill={viewStyle.mask.color}
              dotColor={AppStylesV2.dusty_Gray}>
              {renderContent(onContentLayout)}
            </TicketMask>
          </>
        )
      )}
    </ScreenWithScroll>
  );
};

export default React.memo(SuccessScreenWithDivider);
