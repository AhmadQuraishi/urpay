import React, { forwardRef, useImperativeHandle, useMemo, useRef } from 'react';
import ViewShot from 'react-native-view-shot';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';
import View from 'src/v2/components/atoms/view';
import Text, { LabelTranslationType } from 'src/v2/components/atoms/text';
import Icon from 'src/v2/components/atoms/media/icon';
import Image from 'src/v2/components/atoms/media/image';
import BackgroundView from 'src/v2/components/molecules/backgroundView';
import { Util } from 'urpay/utils';
import { getScaleSize as s } from 'urpay/utils/dimensionsUtil';
import styles from './styles';

export interface IGiftShareCardRef {
  capture: () => Promise<string | undefined>;
}

export interface IGiftShareCardProps {
  productImageUrl?: string;
  productName: LabelTranslationType;
  senderName: string;
  senderProfilePic?: string;
  giftMessage?: string;
}

const GiftShareCard = forwardRef<IGiftShareCardRef, IGiftShareCardProps>(
  (
    { productImageUrl, productName, senderName, senderProfilePic, giftMessage },
    ref
  ) => {
    const viewStyle = useStyle(styles);
    const { AppStylesV2 } = useTheme();
    const viewShotRef = useRef<ViewShot>(null);

    useImperativeHandle(ref, () => ({
      async capture() {
        try {
          return await viewShotRef.current?.capture?.();
        } catch (error) {
          console.error('GiftShareCard capture failed:', error);
          return undefined;
        }
      },
    }));

    const senderImageUri = useMemo(
      () =>
        senderProfilePic
          ? Util.Functions.GetProfileImageURI(senderProfilePic)
          : undefined,
      [senderProfilePic]
    );

    const gradientProps = useMemo(
      () => ({
        colors: AppStylesV2.header_gradiant,
        style: viewStyle.gradient,
      }),
      [AppStylesV2.header_gradiant, viewStyle.gradient]
    );

    return (
      <ViewShot
        ref={viewShotRef}
        style={viewStyle.offscreen}
        options={{ format: 'png', quality: 1 }}
      >
        <View style={viewStyle.card}>
          <BackgroundView gradientProps={gradientProps}>
            <Icon
              name="GlobalGiftShareGlowTopRight"
              width={s(270)}
              height={s(306)}
              style={viewStyle.glowTopRight}
            />
            <Icon
              name="GlobalGiftShareGlowLeft"
              width={s(263)}
              height={s(358)}
              style={viewStyle.glowLeft}
            />
            <Icon
              name="GlobalGiftShareGlowLowerRight"
              width={s(378)}
              height={s(318)}
              style={viewStyle.glowLowerRight}
            />
            <Icon
              name="GlobalGiftShareRibbonRight"
              width={s(155)}
              height={s(131)}
              style={viewStyle.ribbonRight}
            />
            <Icon
              name="GlobalGiftShareRibbonLowerLeft"
              width={s(171)}
              height={s(227)}
              style={viewStyle.ribbonLowerLeft}
            />
          </BackgroundView>

          <Icon
            name="GlobalGiftShareLogo"
            width={s(86)}
            height={s(24)}
            style={viewStyle.logo}
          />

          <View style={viewStyle.sheet}>
            <View style={viewStyle.sheetContent}>
              <View style={viewStyle.titleGroup}>
                <View style={viewStyle.titleAndMessage}>
                  <Text
                    label={{ key: 'GiftReceived.SuccessTitle' }}
                    textSize="XXL"
                    weight="bolder"
                    align="center"
                    color={AppStylesV2.content_body}
                    style={viewStyle.title}
                  />
                  {giftMessage?.length && (
                    <View style={viewStyle.giftMessage}>
                      <Text
                        label={`${giftMessage}`}
                        textSize="S"
                        weight="light"
                        align="center"
                        color={AppStylesV2.content_body}
                        style={viewStyle.giftMessageText}
                      />
                    </View>
                  )}
                </View>
                <View style={viewStyle.giftContent}>
                  <View style={viewStyle.productVisual}>
                    <Icon
                      name="GlobalGiftShareDecorativeShapes"
                      width={s(259)}
                      height={s(143)}
                      style={viewStyle.decorativeShapes}
                    />
                    <View style={viewStyle.productImageWrapper}>
                      {!!productImageUrl && (
                        <Image
                          name={productImageUrl}
                          width={s(143)}
                          height={s(149)}
                          resizeMode="contain"
                        />
                      )}
                      <Icon
                        name="GlobalGiftShareConfettiStroke1"
                        width={s(16)}
                        height={s(21)}
                        style={viewStyle.confettiStroke1}
                      />
                      <Icon
                        name="GlobalGiftShareConfettiStroke2"
                        width={s(16)}
                        height={s(21)}
                        style={viewStyle.confettiStroke2}
                      />
                    </View>
                  </View>

                  <Text
                    label={productName}
                    textSize="S"
                    weight="bolder"
                    align="center"
                    color={AppStylesV2.content_body}
                    style={viewStyle.content_body}
                  />
                </View>
              </View>

              <View style={viewStyle.beneficiary}>
                <View style={viewStyle.avatar}>
                  <View style={viewStyle.avatarCircle}>
                    {senderImageUri ? (
                      <Image
                        name={senderImageUri}
                        width={s(40)}
                        height={s(40)}
                        resizeMode="cover"
                      />
                    ) : (
                      <Text
                        label={Util.Functions.getFirstTwoInitials(senderName)}
                        textSize="XS"
                        weight="bold"
                        color={AppStylesV2.content_body}
                      />
                    )}
                  </View>
                  <View style={viewStyle.avatarBadge}>
                    <Icon
                      name="GlobalGiftShareWalletBadge"
                      width={s(6)}
                      height={s(8)}
                    />
                  </View>
                </View>
                <View style={viewStyle.beneficiaryText}>
                  <Text
                    label={{ key: 'neopGlobalGifts.GiftReceived.Label' }}
                    textSize="XS"
                    weight="light"
                    color={AppStylesV2.content_paragraph}
                  />
                  <Text
                    label={senderName}
                    textSize="S"
                    weight="regular"
                    numberOfLines={1}
                    color={AppStylesV2.content_body}
                  />
                </View>
              </View>
            </View>
          </View>

          <View style={viewStyle.hero}>
            <Icon
              name="GlobalGiftShareHeart"
              width={s(56)}
              height={s(69)}
              style={viewStyle.heart}
            />
            <View style={viewStyle.giftIllustration}>
              <Image
                name="GlobalGiftShareGiftIllustration"
                width={s(122)}
                height={s(150)}
                resizeMode="cover"
              />
            </View>
            <Icon
              name="GlobalGiftShareSparkle"
              width={s(17)}
              height={s(19)}
              style={viewStyle.sparkle1}
            />
            <Icon
              name="GlobalGiftShareSparkle"
              width={s(17)}
              height={s(19)}
              style={viewStyle.sparkle2}
            />
            <Icon
              name="GlobalGiftShareSparkle"
              width={s(17)}
              height={s(19)}
              style={viewStyle.sparkle3}
            />
            <Icon
              name="GlobalGiftShareConfetti"
              width={s(24)}
              height={s(25)}
              style={viewStyle.confetti1}
            />
            <Icon
              name="GlobalGiftShareConfetti"
              width={s(24)}
              height={s(25)}
              style={viewStyle.confetti2}
            />
          </View>
        </View>
      </ViewShot>
    );
  }
);

export default React.memo(GiftShareCard);
