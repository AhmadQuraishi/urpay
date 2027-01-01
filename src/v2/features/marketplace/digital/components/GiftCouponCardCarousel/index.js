import React, {useCallback} from 'react';
import {Animated, StyleSheet, View} from 'react-native';
import GiftCouponCard from '../GiftCouponCard';
import {IndicatorV2} from '../indicator/IndicatorV2';
import CachedImage from '../CachedImage';
import StackCarousel from '../StackCarousel';
import {
  GIFT_CARD_HEIGHT,
  GIFT_CARD_WIDTH,
  RECEIVED_GIFT_CARD_HEIGHT,
} from '../../util';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

const GiftCouponCardCarousel = ({
  giftsDataSource,
  isOccasionCard = false,
  showCoupon = false,
  showIndicator = false,
  onSnapToItem,
  offset = 18,
  widthDropShadow = false,
  giftCardBrandStyles,
  giftCardHeight = undefined,
}) => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const scrollXIndex = React.useRef(new Animated.Value(0)).current;
  const scrollXAnimated = React.useRef(new Animated.Value(0)).current;
  const [indicatorIndex, setIndicatorIndex] = React.useState(0);
  const offsetForDataLength = giftsDataSource?.length <= 1 ? 0 : offset;

  React.useEffect(() => {
    Animated.spring(scrollXAnimated, {
      toValue: scrollXIndex,
      useNativeDriver: true,
    }).start();
  }, [scrollXIndex]);

  React.useEffect(() => {
    if (onSnapToItem) {
      onSnapToItem(indicatorIndex);
    }
  }, [indicatorIndex]);

  const setActiveIndex = useCallback((activeIndex) => {
    scrollXIndex.setValue(activeIndex);
    setIndicatorIndex(activeIndex);
  }, []);

  const renderItemOccasions = useCallback(({item, index}) => {
    const {color, imgUrl} = item ?? {};
    return (
      <View
        
        style={[styles.card, {backgroundColor: color}]}>
        <View
          
          style={styles.backdrop}
        />
        <CachedImage
          
          uri={imgUrl}
          width={GIFT_CARD_WIDTH}
          height={RECEIVED_GIFT_CARD_HEIGHT}
          style={styles.cardImage}
        />
      </View>
    );
  }, []);

  const renderItemGifts = useCallback(({item, index}) => {
    return (
      <View
        
        style={styles.card}>
        <GiftCouponCard
          
          giftDetailsNameTextProps={{
            numberOfLines: 2,
          }}
          containerStyles={styles.cardContainerStyles}
          giftDetails={item}
          giftCardBrandStyles={giftCardBrandStyles}
          giftCardHeight={giftCardHeight}
          dividerStyle={{borderWidth: 0.5}}
        />
      </View>
    );
  }, []);
  const renderItemGiftsWithCoupon = useCallback(({item, index}) => {
    return (
      <View
        
        style={styles.card}>
        <GiftCouponCard
          
          giftDetails={item}
          showCoupon
          showCopyToast
          containerStyles={styles.cardContainerStyles}
          giftCardBrandStyles={giftCardBrandStyles}
          giftCardHeight={giftCardHeight}
          dividerStyle={{borderWidth: 0.5}}
          copyIcon="mp-voucher"
          copyTextColor={AppStylesV2.content_accent}
        />
      </View>
    );
  }, []);

  return (
    <View
      
      style={styles.container}
      pointerEvents={isOccasionCard ? 'none' : 'auto'}>
      <StackCarousel
        
        data={giftsDataSource}
        renderItem={
          isOccasionCard
            ? renderItemOccasions
            : showCoupon
              ? renderItemGiftsWithCoupon
              : renderItemGifts
        }
        cellWidth={GIFT_CARD_WIDTH}
        style={{
          width: GIFT_CARD_WIDTH,
          paddingStart: giftsDataSource?.length <= 1 ? 0 : 5,
        }}
        onSnapToItem={setActiveIndex}
        offset={offsetForDataLength}
        widthDropShadow={widthDropShadow}
        opacityInterval={widthDropShadow ? 0.2 : 0.1}
        dropShadowStyles={{
          borderRadius: 20,
        }}
      />
      {showIndicator && giftsDataSource.length > 1 && (
        <View
          
          style={styles.indicatorContainer}>
          <IndicatorV2
            
            activeIndex={indicatorIndex}
            animationVar={scrollXAnimated}
            length={giftsDataSource?.length}
            indicatorcolor={AppStylesV2.border_action}
            indicatorItemColor={AppStylesV2.border_action}
          />
        </View>
      )}
    </View>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      width: '100%',
      alignItems: 'center',
      marginTop: 24,
    },
    backdrop: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      backgroundColor: AppStylesV2.background_dark_5,
      borderRadius: 20,
    },
    card: {
      width: GIFT_CARD_WIDTH,
      overflow: 'hidden',
      borderRadius: 20,
    },
    cardImage: {
      borderRadius: 20,
    },
    carouselContainer: {
      direction: 'ltr',
    },
    indicatorContainer: {
      direction: 'ltr',
      marginTop: 24,
    },
    cardContainerStyles: {
      height: RECEIVED_GIFT_CARD_HEIGHT,
    },
  });

export default GiftCouponCardCarousel;
