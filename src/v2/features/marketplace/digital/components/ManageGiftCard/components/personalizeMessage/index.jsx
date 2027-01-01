// @flow

import React, {useState, useCallback, useEffect, useRef} from 'react';
import {useTranslation} from 'react-i18next';
import {KeyboardAvoidingView, Platform, View} from 'react-native';
import FlipCard from 'react-native-flip-card';
import {useFocusEffect, useNavigation} from '@react-navigation/core';
import Text from 'src/components/TextV2';
import style from './styles';
import {CardBack} from './cardBack';
import {CardFront} from './cardFront';
import MarketPlaceRoutesList from 'src/v2/features/marketplace/routes/RoutesList';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import {ScreenContainer} from 'src/v2/features/marketplace/digital/components/ScreenContainer';
import {useDispatch, useSelector} from 'react-redux';
import {getDMPGiftModeProps} from 'urpay/redux/redux.selectors';
import {SetDMPGiftMode} from 'urpay/redux/redux.actions';
import MarketPlaceGiftCardCloseModal from 'src/v2/features/marketplace/components/MarketPlaceGiftCardCloseModal';
import {startGiftMode} from '../../../../../util';
import {
  addOrIncrementItemQuantity,
  getCartWithCartTotal,
} from 'src/v2/features/marketplace/digital/util/cartUtil';

const GiftPersonalizeCard = () => {
  const dispatch = useDispatch();
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {t, i18n} = useTranslation();
  const navigation = useNavigation();
  const giftMode = useSelector(getDMPGiftModeProps);
  const [isFlipped, setIsFlipped] = useState(false);
  const isFlippedRef = useRef(isFlipped);
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const backgroundColor =
    giftMode?.giftOccasion?.selectedCard?.color ?? AppStylesV2.primary;
  const exitPageRef = React.useRef(null);

  useEffect(() => {
    dispatch(
      SetDMPGiftMode({
        ...giftMode,
        giftMessage: message,
      })
    );
    setIsFlipped(false);
  }, []);

  const handleFlip = useCallback(() => {
    setIsFlipped((prev) => !prev);
  }, []);

  const handleMessageChange = useCallback((text) => {
    setMessage(text);
  }, []);
  const handleStoreMessage = () => {
    dispatch(
      SetDMPGiftMode({
        ...giftMode,
        giftMessage: message,
      })
    );
  };
  const handleNext = useCallback(async () => {
    if (isLoading) return; // Prevent multiple calls

    setIsLoading(true);
    try {
      const {
        checkOutData,
        enteredFromNormalStore = false,
        isGiftMode = false,
      } = giftMode ?? {};
      await handleStoreMessage();
      if (enteredFromNormalStore && !isGiftMode) {
        await startGiftMode(enteredFromNormalStore);
        navigation.navigate(MarketPlaceRoutesList.MARKETPLACE_CHECKOUT, {
          ...checkOutData,
          isGift: true, // Explicitly pass gift mode
        });
      } else {
        navigation.navigate(MarketPlaceRoutesList.MARKETPLACE_CHECKOUT, {
          ...checkOutData,
        });
      }
    } catch (error) {
      console.error('Error in handleNext:', error);
    } finally {
      setIsLoading(false);
    }
  }, [giftMode, message, navigation, isLoading]);

  const endActions = [
    {
      icon: 'CrossV4',
      onPress: () => {
        exitPageRef?.current?.openModal();
        setMessage('');
      },
    },
  ];
  const handlePreview = () => {
    handleStoreMessage();
    navigation.navigate(MarketPlaceRoutesList.DIGITAL.GIFT_PREVIEW_CARD);
  };
  const exitPage = () => {
    dispatch(
      SetDMPGiftMode({
        ...giftMode,
        giftMessage: '',
      })
    );
    navigation.navigate(MarketPlaceRoutesList.CART);
  };
  const disabled = React.useMemo(
    () => message?.trim()?.length === 0 || isLoading,
    [message, isLoading]
  );

  // Keep ref updated with latest state
  useEffect(() => {
    isFlippedRef.current = isFlipped;
  }, [isFlipped]);

  useEffect(() => {
    setTimeout(() => {
      if (!isFlippedRef.current) {
        handleFlip();
      }
    }, 2000);
  }, []);
  return (
    <ScreenContainer
      title={t('EVoucher.GiftType.Header')}
      withBack
      endActions={endActions}
      withContentFillContainer
      withScrollView={true}
      secondaryButton={{
        text: t('Preview.Button'),
        onPress: handlePreview,
        disabled: disabled,
      }}
      primaryButton={{
        text: t('General.Next'),
        onPress: handleNext,
        disabled: disabled,
        loading: isLoading,
      }}>
      <KeyboardAvoidingView
        behavior={Platform.select({
          android: 'height',
          ios: 'padding',
          default: 'height',
        })}
        keyboardVerticalOffset={110}
        style={{flex: 1}}>
        <Text
          size={'24'}
          color={AppStylesV2.content_heading}
          style={{marginTop: 24}}>
          {t('EVoucher.GiftCard.Section')}
        </Text>
        <View
          style={[
            styles.container,
            {flux: 1, justifyContent: 'center', alignItems: 'center'},
          ]}>
          <FlipCard
            style={{paddingTop: 70}}
            friction={6}
            perspective={1000}
            flipHorizontal
            flipVertical={false}
            flip={isFlipped}
            clickable>
            {/* Front Side :: Selected Card */}
            <CardFront
              imageUrl={giftMode?.giftOccasion?.selectedCard?.imgUrl}
              onPress={handleFlip}
              width={263}
              height={362}
            />
            {/* Back Side */}
            <CardBack
              backgroundColor={backgroundColor}
              placeholderText={t('EVoucher.GMessage.Placeholder')}
              placeholderStyle={{
                color: AppStylesV2.content_inverted,
                fontSize: 24,
                fontFamily: i18n.language === 'ar' ? 'SF Arabic' : 'SF Pro',
                fontWeight: '400',
                opacity: 0.6,
              }}
              textStyle={{
                color: AppStylesV2.content_inverted,
                fontSize: 20,
                fontFamily: i18n.language === 'ar' ? 'SF Arabic' : 'SF Pro',
                fontWeight: 'regular',
              }}
              maxLength={60}
              counterStyle={{color: AppStylesV2.content_inverted}}
              textMessage={message}
              onSetTextMessage={handleMessageChange}
              onPress={handleFlip}
            />
          </FlipCard>
        </View>

        <MarketPlaceGiftCardCloseModal ref={exitPageRef} exitPage={exitPage} />
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
};

export default GiftPersonalizeCard;
