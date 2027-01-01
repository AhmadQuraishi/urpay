import React, {memo, useCallback, useMemo} from 'react';
import {View, StyleSheet} from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import BlurView from 'src/v2/components/atoms/blurView';
import {BLUR_TYPES} from 'src/v2/components/atoms/blurView/constants';
import FastImage from 'react-native-fast-image';
import Clipboard from '@react-native-clipboard/clipboard';
import {useDispatch} from 'react-redux';
import {t} from 'i18next';

import {Util} from 'urpay/utils/index';
import {SetToast} from 'urpay/redux/redux.actions';

import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

import Icon from 'src/v2/components/atoms/media/icon';
import Image from 'src/v2/components/atoms/media/image';
import Text, {
  LabelTranslationType,
  TextSize,
} from 'src/v2/components/atoms/text';
import Avatar from 'src/v2/components/atoms/avatar';

import {CARD_CODE} from 'src/v2/features/cards/util/constants';
import styles from './style';

interface IBankCardProps {
  textColor?: string;
  onPress?: () => void;
  height?: number;
  width?: number;
  topRightIcon?: {
    iconName: string;
    fill?: string;
  };
  topLeftIcon?: {iconName: string; fill: string};
  bottomRightSection?: {
    iconProps?: {
      iconName: string;
      fill?: string;
      width?: number;
      height?: number;
    };
    textProps?: {
      label?: LabelTranslationType;
      color?: string;
      backgroundColor?: string;
    };
  };
  cardNumber?: string;
  cardHolderName?: string;
  hideCardHolderTitle?: boolean;
  cardHolderTextSize?: TextSize;
  cardNumberTextSize?: TextSize;
  cardBGImg?: any;
  ccv?: string | number;
  expiryDate?: string;
  index?: number;
  withShadow?: boolean;
  productCode?: string;
  forceLTRContent?: boolean;
  isLocked?: boolean;
}

// Helper function to split card number into groups of 4
const splitCardNumber = (number: string): string[] => {
  const digitsOnly = number.replace(/\s+/g, '');
  return digitsOnly.match(/.{1,4}/g) || [digitsOnly];
};

const LockedView = ({locked}) => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);

  if (!locked) {
    return null;
  }

  return (
    <>
      <BlurView
        style={StyleSheet.absoluteFill}
        blurType={BLUR_TYPES.DARK}
        blurAmount={1.5}
        reducedTransparencyFallbackColor={AppStylesV2.background_light_40}
      />
      <View style={style.lockedContainer}>
        <Avatar
          iconName="LockClosed"
          size="medium"
          backgroundColor={AppStylesV2.content_inverted}
        />
        <Text
          textSize={'XS'}
          label={{key: 'cards.temporaryBlock'}}
          color={AppStylesV2.content_inverted}
        />
      </View>
    </>
  );
};

const MemoLockedView = memo(LockedView);

const BankCard = ({
  textColor,
  onPress,
  height,
  width,
  topRightIcon,
  topLeftIcon,
  bottomRightSection,
  cardNumber,
  cardNumberTextSize = 'L',
  cardHolderName,
  cardHolderTextSize = 'M',
  cardBGImg,
  ccv,
  expiryDate,
  withShadow,
  productCode,
  hideCardHolderTitle,
  forceLTRContent = false,
  isLocked = false,
}: IBankCardProps) => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const dispatch = useDispatch();
  const udpatedTextColor = useMemo(() => {
    return textColor || AppStylesV2.content_inverted;
  }, [textColor]);

  const cardTopSectionStyle = useMemo(
    () => [
      style.cardTopSection,
      forceLTRContent && style.ltrDirection,
      {justifyContent: topLeftIcon ? 'space-between' : 'flex-end'},
    ],
    [forceLTRContent, topLeftIcon]
  );

  const copyToClipboard = (copy: string, msgKey: string) => {
    Clipboard.setString(copy);
    dispatch(SetToast(t(msgKey), 'success'));
  };

  const getCardType = useCallback(() => {
    const numberNoSpace = String(cardNumber?.replace('_', '') || '').replace(
      /\s+/g,
      ''
    );
    return Util.Functions.GetCreditCardType(numberNoSpace);
  }, [cardNumber]);

  const backgroundColors = useMemo(() => {
    const cardType = getCardType();
    if (cardType === Util.Constants.CREDIT_CARD_TYPES.MADA) {
      return AppStylesV2.lavenderPurple;
    }
    if (cardType === Util.Constants.CREDIT_CARD_TYPES.MASTER) {
      return AppStylesV2.solid_color_32;
    }
    return AppStylesV2.solid_color_31;
  }, [AppStylesV2, getCardType]);

  const BottomRightIconAndStatus = useMemo(() => {
    return (
      <View
        style={[
          style.bottomRightContainer,
          forceLTRContent && style.ltrDirection,
        ]}>
        {/* {bottomRightSection?.textProps?.label && (
          <View
            style={[
              style.statusBadge,
              {
                backgroundColor:
                  bottomRightSection.textProps.backgroundColor ||
                  AppStylesV2.background_light_negative,
              },
            ]}>
            <Text
              label={bottomRightSection.textProps.label}
              color={bottomRightSection.textProps.color || udpatedTextColor}
              textSize={'XS'}
            />
          </View>
        )} */}
        {bottomRightSection?.iconProps && (
          <Icon
            name={bottomRightSection.iconProps.iconName}
            width={bottomRightSection.iconProps.width || 60}
            height={bottomRightSection.iconProps.height || 20}
            fill={bottomRightSection.iconProps.fill}
          />
        )}
      </View>
    );
  }, [bottomRightSection, udpatedTextColor]);

  const renderMaskedCardNumber = useMemo(() => {
    const fullNumber = cardNumber || '';

    // If no underscore, format with appropriate spacing (14px gap)
    if (!fullNumber.includes('_')) {
      const groups = splitCardNumber(fullNumber);
      return (
        <View style={style.cardNumber}>
          {groups.map((group, index) => (
            <Text
              key={index}
              textSize={cardNumberTextSize}
              weight="regular"
              label={group}
              color={udpatedTextColor}
            />
          ))}
        </View>
      );
    }

    // Get last 4 digits
    const last4 = fullNumber.replace(/\s+/g, '').slice(-4);

    // Render: dots groups + last 4 digits
    const Dot = () => (
      <View
        style={{
          width: 6.15,
          height: 6.15,
          borderRadius: 3,
          backgroundColor: '#FFFFFF8C',
        }}
      />
    );
    const DotGroup = ({count}: {count: number}) => (
      <View
        style={[
          {flexDirection: 'row', gap: 4},
          forceLTRContent && style.ltrDirection,
        ]}>
        {Array(count)
          .fill(0)
          .map((_, i) => (
            <Dot key={i} />
          ))}
      </View>
    );

    return (
      <View style={style.cardNumberWithDots}>
        <DotGroup count={4} />
        <DotGroup count={4} />
        <DotGroup count={3} />
        <Text
          textSize={cardNumberTextSize}
          weight="regular"
          label={last4}
          color={udpatedTextColor}
        />
      </View>
    );
  }, [cardNumber, cardNumberTextSize, udpatedTextColor]);

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      disabled={!onPress}
      style={[
        {
          height: height || Util.Functions.GetDeviceDimensions().height * 0.59,
          width: width || Util.Functions.GetDeviceDimensions().width * 0.68,
          overflow: 'hidden',
          borderRadius: AppStylesV2.border_radius_16,
        },
      ]}>
      <View style={style.backgroundImageContainer}>
        {cardBGImg ? (
          <Image
            sourceType="image"
            name={cardBGImg}
            style={style.backgroundImage}
            resizeMode={FastImage.resizeMode.stretch}
          />
        ) : (
          <View
            style={[
              style.backgroundImage,
              {
                backgroundColor: backgroundColors,
                borderRadius: AppStylesV2.border_radius_16,
              },
            ]}
          />
        )}
      </View>
      <View style={[style.innerInfo, forceLTRContent && style.ltrDirection]}>
        <>
          <View style={cardTopSectionStyle}>
            {topLeftIcon && (
              <Icon
                name={topLeftIcon.iconName}
                width={49}
                height={16}
                fill={topLeftIcon.fill}
              />
            )}
            {topRightIcon?.iconName && (
              <Icon
                name={topRightIcon.iconName}
                width={74}
                height={19}
                fill={topRightIcon?.fill}
                style={{marginLeft: 4}}
              />
            )}
          </View>

          {(ccv || expiryDate) && (
            <View style={style.cardMiddleSection}>
              <View
                style={[
                  {flexDirection: 'row', alignItems: 'center'},
                  forceLTRContent && style.ltrDirection,
                ]}>
                {cardHolderName && (
                  <Text
                    textSize={cardHolderTextSize}
                    label={cardHolderName}
                    color={udpatedTextColor}
                  />
                )}
                <TouchableOpacity
                  onPress={() =>
                    copyToClipboard(
                      cardHolderName!,
                      productCode === CARD_CODE.BRACELET
                        ? 'Cards.BracIfo.SuccessMsg2'
                        : 'neopCards.popSuc.SuccessMsg2'
                    )
                  }>
                  <Icon name={'CopyOutline'} width={35} height={16} />
                </TouchableOpacity>
              </View>

              <View
                style={[
                  {flexDirection: 'row', alignItems: 'center', gap: 8},
                  forceLTRContent && style.ltrDirection,
                ]}>
                {renderMaskedCardNumber}
                <TouchableOpacity
                  onPress={() =>
                    copyToClipboard(
                      cardNumber!,
                      productCode === CARD_CODE.BRACELET
                        ? 'Cards.BracIfo.SuccessMsg1'
                        : 'neopCards.popSuc.SuccessMsg1'
                    )
                  }>
                  <Icon name={'CopyOutline'} width={40} height={16} />
                </TouchableOpacity>
              </View>

              <View
                style={[
                  style.bottomSecureSection,
                  forceLTRContent && style.ltrDirection,
                ]}>
                {expiryDate && (
                  <View
                    style={[
                      style.bottomSecureWithCopy,
                      forceLTRContent && style.ltrDirection,
                    ]}>
                    <View style={style.bottomSecureElement}>
                      <Text
                        label={{key: 'Card.CardInfo.Label3'}}
                        color={udpatedTextColor}
                        textSize={'XS'}
                        weight="light"
                      />
                      <Text
                        label={expiryDate}
                        color={udpatedTextColor}
                        textSize="M"
                      />
                    </View>
                  </View>
                )}
                {ccv && (
                  <View
                    style={[
                      style.bottomSecureWithCopy,
                      forceLTRContent && style.ltrDirection,
                    ]}>
                    <View style={style.bottomSecureElement}>
                      <Text
                        label={'CVV'}
                        color={udpatedTextColor}
                        textSize={'XS'}
                        weight="light"
                      />
                      <Text
                        label={String(ccv)}
                        color={udpatedTextColor}
                        textSize="M"
                      />
                    </View>
                    <TouchableOpacity
                      onPress={() =>
                        copyToClipboard(
                          String(ccv),
                          'Cards.BracIfo.SuccessMsg4'
                        )
                      }>
                      <Icon name={'CopyOutline'} width={35} height={16} />
                    </TouchableOpacity>
                  </View>
                )}
                {BottomRightIconAndStatus}
              </View>
            </View>
          )}

          {!ccv && !expiryDate && (
            <View style={style.cardMiddleSection}>
              {renderMaskedCardNumber}
              <View
                style={[
                  style.cardBottomSection,
                  forceLTRContent && style.ltrDirection,
                ]}>
                <View style={{gap: 6}}>
                  {!hideCardHolderTitle && (
                    <Text
                      textSize={'XS'}
                      weight="light"
                      label={{key: 'neopCards.SigView.Label1'}}
                      color={udpatedTextColor}
                    />
                  )}
                  {cardHolderName && (
                    <Text
                      textSize={cardHolderTextSize}
                      label={cardHolderName}
                      color={udpatedTextColor}
                    />
                  )}
                </View>
                {BottomRightIconAndStatus}
              </View>
            </View>
          )}
        </>
      </View>
      <MemoLockedView locked={isLocked} />
    </TouchableOpacity>
  );
};

export default React.memo(BankCard);
