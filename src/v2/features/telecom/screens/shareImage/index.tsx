import React, { useEffect, useMemo, useRef, useCallback } from 'react';
import { ImageBackground } from 'react-native';
import ViewShot from 'react-native-view-shot';
import { useStyle } from 'src/Theme/useStyle';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import styles from './styles';
import Title from 'src/v2/components/atoms/title';
import Avatar from 'src/v2/components/atoms/avatar';
import Text from 'src/v2/components/atoms/text';
import View from 'src/v2/components/atoms/view';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import SubTitle from 'src/v2/components/atoms/subTitle';
import { useTheme } from 'src/Theme/useTheme';
import { Util } from 'src/util';

const SUCCESS_CARD_IMAGE = require('src/assets/img/SuccessCard.png');
const SUCCESS_BG_IMAGE = require('src/assets/img/SuccessBg.png');

type ShareImageParams = {
  details?: {
    title?: string;
    plan?: string;
    amount?: number | string;
    currency?: string;
    providerName?: string;
    mobile?: string;
    duration?: string;
    purchaseAmount?: number | string;
    purchaseDate?: string;
    avatar?: {
      iconName?: string;
      backgroundColor?: string;
      fill?: string;
    };
  };
  autoShare?: boolean;
  onCapture: () => any;
};

const ShareImageScreen: React.FC = (props: ShareImageParams) => {
  const viewStyle = useStyle(styles);
  const { AppStylesV2 } = useTheme();
  const viewShotRef = useRef<ViewShot>(null);
  const hasSharedRef = useRef(false);

  const details = props.details ?? {};

  const title = details.title || '';
  const plan = details.plan || '';
  const amount = details.amount ?? '';
  const currency = details.currency || 'SAR';
  const providerName = details.providerName || '';
  const mobile = details.mobile || '';
  const duration = details.duration || '';
  const purchaseAmount = details.purchaseAmount ?? `${amount}`;

  const purchaseDate =
    details.purchaseDate ||
    Util.Functions.DateTimeFormat(
      new Date().toISOString(),
      false,
      false,
      'en',
      true
    );

  const avatarProps = useMemo(
    () => ({
      iconName: details.avatar?.iconName || '',
      size: 'large' as const,
      backgroundColor: details.avatar?.backgroundColor,
      fill: details.avatar?.fill || AppStylesV2.background_light,
    }),
    [details.avatar, AppStylesV2]
  );

  const captureAndShare = useCallback(async () => {
    if (hasSharedRef.current) return;
    hasSharedRef.current = true;
    try {
      const uri = await viewShotRef.current?.capture?.();
      if (uri) {
        Util.Functions.ShareImage(title, uri, 'urpay');
        props.onCapture();
      }
    } catch (err) {
      console.error('Share image failed', err);
    }
  }, [title]);

  useEffect(() => {
    const timer = setTimeout(() => {
      captureAndShare();
    }, 500);
    return () => clearTimeout(timer);
  }, [captureAndShare]);

  return (
    <ViewShot
      ref={viewShotRef}
      options={{ format: 'jpg', quality: 0.95 }}
      style={{ flex: 1 }}
    >
      <ImageBackground
        resizeMode="stretch"
        source={SUCCESS_BG_IMAGE}
        style={viewStyle.container}
      >
        <ScreenWithScroll
          scrollEnabled={false}
          screenStyle={{
            style: viewStyle.screenWrapper,
            contentStyle: viewStyle.screenContent,
          }}
          contentStyle={viewStyle.secContent}
        >
          <ImageBackground
            resizeMode="stretch"
            source={SUCCESS_CARD_IMAGE}
            style={viewStyle.cardContainer}
            imageStyle={viewStyle.cardImage}
          >
            <Title
              label={'Local Mobile Recharge'}
              textSize="XXL"
              weight="bold"
              align="center"
              style={viewStyle.title}
            />

            <Avatar
              iconName={avatarProps.iconName}
              size="large"
              backgroundColor={avatarProps.backgroundColor}
              fill={avatarProps.fill}
              style={viewStyle.avatar}
            />

            <Text
              label={plan}
              textSize="M"
              align="center"
              style={viewStyle.planText}
            />

            <View style={viewStyle.amountContainer}>
              <AmountLabel
                amount={amount}
                currency={currency}
                amountSize="XL"
                currencySize="L"
                decimalSize="L"
                textColor={viewStyle.amountColor}
              />
              <SubTitle
                label="(VAT inc)"
                textSize="XS"
                color={viewStyle.vatText}
              />
            </View>

            <Text
              label="-------------------------------------------------"
              textSize="XS"
              align="center"
              style={viewStyle.divider}
              color={viewStyle.dividerColor}
            />

            <View style={viewStyle.detailsContainer}>
              <View style={viewStyle.detailItem}>
                <SubTitle
                  label="Provider"
                  textSize="XS"
                  color={viewStyle.detailLabel}
                />
                <Text label={providerName} textSize="S" weight="bold" />
              </View>

              <View style={viewStyle.detailItem}>
                <SubTitle
                  label={{
                    key: 'sawaRecharge.serviceNumber',
                  }}
                  textSize="XS"
                  color={viewStyle.detailLabel}
                />
                <Text label={mobile} textSize="S" weight="bold" />
              </View>

              <View style={viewStyle.detailItem}>
                <SubTitle
                  label="Duration"
                  textSize="XS"
                  color={viewStyle.detailLabel}
                />
                <Text label={duration} textSize="S" weight="bold" />
              </View>

              <View style={viewStyle.detailItem}>
                <SubTitle
                  label="Purchase amount"
                  textSize="XS"
                  color={viewStyle.detailLabel}
                />
                <AmountLabel
                  amount={purchaseAmount}
                  currency={currency}
                  amountSize="S"
                  currencySize="S"
                  decimalSize="S"
                  textColor={viewStyle.amountColor}
                />
              </View>

              <View style={viewStyle.detailItem}>
                <SubTitle
                  label="Purchase date"
                  textSize="XS"
                  color={viewStyle.detailLabel}
                />
                <Text label={purchaseDate} textSize="S" weight="bold" />
              </View>
            </View>
          </ImageBackground>
        </ScreenWithScroll>
      </ImageBackground>
    </ViewShot>
  );
};

export default ShareImageScreen;
