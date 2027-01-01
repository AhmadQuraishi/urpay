// @flow

import React, {useState, useCallback, useRef, useEffect} from 'react';
import {useTranslation} from 'react-i18next';
import {Animated, KeyboardAvoidingView, Platform, View} from 'react-native';
import FlipCard from 'react-native-flip-card';
import {useNavigation, useRoute} from '@react-navigation/core';
import Text from 'src/components/TextV2';
import style from './styles';
import {CardBack} from './cardBack';
import {CardFront} from './cardFront';
import MarketPlaceRoutesList from 'src/v2/features/marketplace/routes/RoutesList';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import {ScreenContainer} from 'src/v2/features/marketplace/digital/components/ScreenContainer';
import Button from 'src/components/ButtonV2';
import {useSelector} from 'react-redux';
import {getDMPGiftModeProps} from 'urpay/redux/redux.selectors';
import StackCarousel from '../../../StackCarousel';
import {GIFT_CARD_WIDTH} from 'src/v2/features/marketplace/digital/util';
import {IndicatorV2} from 'src/components/CardsSliderV2/indicatorV2';
import {startGiftMode} from 'src/v2/features/marketplace/util';
import MarketPlaceGiftCardCloseModal from 'src/v2/features/marketplace/components/MarketPlaceGiftCardCloseModal';
const GiftPreviewCard = () => {
  const {AppStylesV2} = useTheme();
  const giftMode = useSelector(getDMPGiftModeProps);
  const route = useRoute();
  const previewFromCheckOut = route?.params?.previewFromCheckOut ?? false;
  const styles = useStyle(style);
  const {t, i18n} = useTranslation();
  const exitPageRef = React.useRef(null);
  const navigation = useNavigation();
  const carouselRef = useRef(null);
  const [flippedIndex, setFlippedIndex] = useState(-1);
  const backgroundColor =
    giftMode?.giftOccasion?.selectedCard?.color ?? AppStylesV2.primary;
  const [isLoading, setIsLoading] = useState(false);
  const handleNext = useCallback(async () => {
    if (isLoading) return; // Prevent multiple calls

    setIsLoading(true);
    try {
      const {
        checkOutData,
        enteredFromNormalStore = false,
        isGiftMode = false,
      } = giftMode ?? {};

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
  }, [giftMode, navigation, isLoading]);

  const endActions = [
    {
      icon: 'CrossV4',
      onPress: () =>
        previewFromCheckOut ? handleNext() : exitPageRef?.current?.openModal(),
    },
  ];
  const products = giftMode?.checkOutData?.products;
  const scrollXIndex = useRef(new Animated.Value(0)).current;
  const scrollXAnimated = useRef(new Animated.Value(0)).current;
  const [index, setIndex] = useState(0);
  const setActiveIndex = useCallback((activeIndex) => {
    scrollXIndex.setValue(activeIndex);
    setIndex(activeIndex);
  }, []);
  const [selectedCard, setSelectedCard] = useState(null);
  const handleFlip = () => {
    setFlippedIndex(flippedIndex === index ? -1 : index);
  };

  useEffect(() => {
    Animated.spring(scrollXAnimated, {
      toValue: scrollXIndex,
      useNativeDriver: true,
    }).start();
  }, [scrollXIndex]);

  const renderItem = ({item, index}) => {
    return (
      <FlipCard
        style={{paddingTop: 32}}
        friction={6}
        perspective={1000}
        flipHorizontal={true}
        flipVertical={false}
        flip={flippedIndex === index}
        clickable={false}>
        {/* Front Side :: Selected Card */}
        <CardFront
          imageUrl={giftMode?.giftOccasion?.selectedCard?.imgUrl}
          onPress={() => {}}
          width={263}
          height={362}
        />
        {/* Back Side */}
        <CardBack
          backgroundColor={backgroundColor}
          textMessage={giftMode?.giftMessage}
          product={item}
          counterStyle={{color: AppStylesV2.content_inverted}}
        />
      </FlipCard>
    );
  };
  return (
    <ScreenContainer
      title={t('Gift.GiftPrev.Header')}
      withBack
      endActions={endActions}
      withContentFillContainer
      withScrollView={true}
      secondaryButton={{
        text: t('ChangeCardDesign.Button'),
        onPress: () => {
          navigation.navigate(MarketPlaceRoutesList.DIGITAL.GIFT_SELECT_CARD);
        },
      }}
      primaryButton={{
        text: t('Confirm.Button'),
        onPress: handleNext,
        disabled: isLoading,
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
        <View style={styles.container}>
          <StackCarousel
            ref={carouselRef}
            data={products}
            renderItem={renderItem}
            cellWidth={GIFT_CARD_WIDTH}
            style={styles.carousel}
            onSnapToItem={setActiveIndex}
            offset={18}
          />
          {products?.length > 1 && (
            <View
              style={[
                styles.indicatorContainer,
                {
                  paddingLeft: i18n.language !== 'en' ? 40 : 0,
                  paddingRight: i18n.language === 'en' ? 0 : 0,
                },
              ]}>
              <IndicatorV2
                activeIndex={index ?? 0}
                animationVar={scrollXAnimated}
                length={products?.length ?? 1}
                indicatorItemColor={AppStylesV2.border_action}
              />
            </View>
          )}
          <View style={{marginVertical: 12}} />
          <Button
            type={'secondary'}
            label={''}
            style={{padding: 16}}
            icon={'CurvedDoubleArrow'}
            iconStyle={{marginRight: 0}}
            cornerRadius={32}
            iconSize={24}
            action={handleFlip}
          />
          <View style={{marginVertical: 3}} />
          <Text size="14" color={AppStylesV2.content_accent}>
            {t('FlipCard.Button')}
          </Text>
        </View>
        <MarketPlaceGiftCardCloseModal ref={exitPageRef} />
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
};

export default GiftPreviewCard;
