// @flow
import { useNavigation } from '@react-navigation/core';
import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
  type Node,
} from 'react';
import { useTranslation } from 'react-i18next';
import { Animated, StyleSheet, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import API from 'src/api';
import Loader from 'src/v2/components/atoms/loader';
import CachedImage from 'src/v2/features/marketplace/digital/components/CachedImage';
import { IndicatorV2 } from 'src/v2/features/marketplace/digital/components/indicator/IndicatorV2';
import useStatusBar from 'src/v2/features/marketplace/hooks/useStatusBar';
import MarketPlaceRoutesList from 'src/v2/features/marketplace/routes/RoutesList';
import { SetDMPGiftMode, SetToast } from 'src/redux/redux.actions';
import StackCarousel from '../../StackCarousel';
import { Util } from 'src/util';
import {
  Gift_CARD_GAP,
  GIFT_CARD_HEIGHT,
  GIFT_CARD_WIDTH,
} from 'src/v2/features/marketplace/digital/util';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import Button from 'src/v2/components/atoms/button';
import { useTheme } from 'src/Theme/useTheme';
import { useStyle } from 'src/Theme/useStyle';
import { getScreenHight } from 'urpay/utils/dimensionsUtil';

import { getDMPGiftModeProps } from 'urpay/redux/redux.selectors';
import Carousel from 'src/v2/components/atoms/carousel';

const GiftSelectCard = (): Node => {
  const giftMode = useSelector(getDMPGiftModeProps);
  const { AppStylesV2 } = useTheme();
  const styles = useStyle(style);
  const { t, i18n } = useTranslation();
  const navigation = useNavigation();
  const dispatch = useDispatch();
  useStatusBar(AppStylesV2.background_default, 'dark-content');

  const scrollXIndex = useRef(new Animated.Value(0)).current;
  const scrollXAnimated = useRef(new Animated.Value(0)).current;
  const [index, setIndex] = useState(0);
  const [occasions, setOccasions] = useState([]);
  const [activeOccasionIndex, setActiveOccasionIndex] = useState(0);
  const [selectedCard, setSelectedCard] = useState(null);
  const [loading, setLoading] = useState(false);
  const carouselRef = useRef(null);
  const [changingOccasion, setChangingOccasion] = useState(false);

  useEffect(() => {
    fetchOccasions().then();
  }, []);

  useEffect(() => {
    Animated.spring(scrollXAnimated, {
      toValue: scrollXIndex,
      useNativeDriver: true,
    }).start();
  }, [scrollXIndex]);

  useEffect(() => {
    if (
      occasions[activeOccasionIndex] &&
      occasions[activeOccasionIndex].cards.length > 0
    ) {
      setSelectedCard(occasions[activeOccasionIndex].cards[0]);
      setIndex(0);
    } else {
      setSelectedCard(null);
      setIndex(0);
    }
  }, [activeOccasionIndex, occasions]);

  const fetchOccasions = async () => {
    try {
      setLoading(true);
      const response = await API.API_Calls.General.getFirebaseEGiftCards();
      if (response.length > 0) {
        setOccasions(response);
      } else {
        dispatch(SetToast(API.getErrorMessage('E000000'), 'danger'));
      }
      if (response.length > 0 && response[0].cards.length > 0) {
        setSelectedCard(response[0].cards[0]);
      }
    } catch (error) {
      console.error('Error fetching occasions:', error);
    } finally {
      setLoading(false);
    }
  };

  const setActiveIndex = useCallback((activeIndex) => {
    scrollXIndex.setValue(activeIndex);
    setIndex(activeIndex);
  }, []);

  const renderItem = useCallback(({ item }) => {
    const { imgUrl, color } = item ?? {};
    return (
      <View style={[styles.card, { backgroundColor: color }]}>
        <View style={styles.backdrop} />
        <CachedImage
          uri={imgUrl}
          width={GIFT_CARD_WIDTH}
          height={GIFT_CARD_HEIGHT}
          style={styles.cardImage}
        />
      </View>
    );
  }, []);

  const handleCardChange = useCallback(
    (cardIndex: number) => {
      setActiveIndex(cardIndex);
      scrollXIndex.setValue(cardIndex);
      if (
        occasions[activeOccasionIndex] &&
        occasions[activeOccasionIndex].cards[cardIndex]
      ) {
        setSelectedCard(occasions[activeOccasionIndex].cards[cardIndex]);
      }
    },
    [activeOccasionIndex, occasions]
  );

  const handleOccasionChange = (occasionIndex: number) => {
    setChangingOccasion(true);
    setActiveOccasionIndex(occasionIndex);
    if (occasions[index] && occasions[index].cards.length > 0) {
      setSelectedCard(occasions[index].cards[0]);
      setIndex(0);
      scrollXIndex.setValue(0);
    } else {
      setSelectedCard(null);
      setIndex(0);
      scrollXIndex.setValue(0);
    }
    if (carouselRef.current) {
      carouselRef.current?.scrollTo?.(0);
    }
  };
  const handleSetMessage = () => {
    const { cards, ...occasionWithoutCards } = occasions[activeOccasionIndex];
    const selectedOccasion = {
      ...occasionWithoutCards,
      selectedCard: selectedCard,
    };
    dispatch(
      SetDMPGiftMode({
        ...giftMode,
        giftOccasion: selectedOccasion,
      })
    );
  };

  const handleNext = useCallback(() => {
    if (selectedCard) {
      handleSetMessage();
      navigation.navigate(MarketPlaceRoutesList.DIGITAL.GIFT_PERSONALIZE_CARD);
    }
  }, [selectedCard, occasions, activeOccasionIndex, navigation]);

  const handleClose = useCallback(() => {
    handleSetMessage();
    navigation.navigate(MarketPlaceRoutesList.CART);
  }, [handleSetMessage, navigation]);

  const disabled = React.useMemo(() => occasions.length === 0, [occasions]);

  const headerProps = {
    headerLabel: t('EVoucher.GiftType.Header'),
    closeIndicator: 'POP',
    rightComponent: (
      <Button
        type="text_action"
        appearance="button_small"
        label={{ key: 'Cancel.Button' }}
        onPress={handleClose}
      />
    ),
  };

  const footerProps = {
    primaryButton: {
      label: t('Select.Button'),
      onPress: handleNext,
      disabled: disabled,
    },
  };

  const filterProps = {
    chipsList: (occasions ?? []).map((occasion, occasionIndex) => ({
      label: t(occasion.phraseKey),
      payload: occasionIndex,
    })),
    initialIndex: activeOccasionIndex,
    onPress: (occasionIndex) => handleOccasionChange(occasionIndex),
    contentStyle: styles.tabs,
  };

  return (
    <ScreenWithScroll
      headerProps={headerProps}
      filterProps={filterProps}
      footerProps={footerProps}
      scrollEnabled={false}
      disableHorizontalPadding
    >
      <View style={styles.mainView}>
        {loading ? (
          <View style={styles.loader}>
            <Loader />
          </View>
        ) : (
          <View style={styles.innerView}>
            {occasions[activeOccasionIndex] && (
              <View style={styles.cardCarouselWrapper}>
                <Carousel
                  ref={carouselRef}
                  mode="parallax"
                  data={occasions[activeOccasionIndex]?.cards}
                  renderItem={renderItem}
                  style={styles.carousel}
                  onSnapToItem={handleCardChange}
                  itemWidth={GIFT_CARD_WIDTH + Gift_CARD_GAP}
                  itemHeight={GIFT_CARD_HEIGHT}
                  isCenter
                />

                <View
                  style={[
                    styles.indicatorContainer,
                    {
                      paddingLeft: i18n.language !== 'en' ? 40 : 0,
                      paddingRight: i18n.language === 'en' ? 0 : 0,
                    },
                  ]}
                >
                  <IndicatorV2
                    activeIndex={index}
                    animationVar={scrollXAnimated}
                    length={occasions[activeOccasionIndex]?.cards?.length}
                    indicatorItemColor={AppStylesV2.border_action}
                  />
                </View>
              </View>
            )}
          </View>
        )}
      </View>
    </ScreenWithScroll>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      paddingTop: Util.Functions.IsIOS() ? 0 : 30,
    },
    container: {
      direction: 'ltr',
    },
    headerStyle: {
      paddingTop: 0,
      backgroundColor: 'transparent',
    },
    mainView: {
      flex: 1,
      justifyContent: 'flex-start',
      backgroundColor: AppStylesV2.background_default,
    },
    innerView: {
      flex: 1,
      justifyContent: 'flex-start',
    },
    tabs: {
      paddingTop: 20,
      paddingLeft: 16,
      paddingBottom: 36,
    },
    cardCarouselWrapper: {
      flex: 1,
      marginTop: 24,
      alignItems: 'center',
    },
    carousel: {
      width: GIFT_CARD_WIDTH,
      paddingStart: 8,
    },
    indicatorContainer: {
      marginTop: getScreenHight(4.75), // TODO: this fix an edge case for small android device
    },
    bottomButtonContainer: {
      paddingHorizontal: AppStylesV2.page_padding,
      paddingBottom: Util.Functions.IsIOS() ? 0 : 30,
    },
    card: {
      width: GIFT_CARD_WIDTH,
      height: GIFT_CARD_HEIGHT,
      borderRadius: 20,
      overflow: 'hidden',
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
    cardImage: {
      borderRadius: 20,
    },
    loader: {
      alignItems: 'center',
      justifyContent: 'center', 
    }
  });

export default GiftSelectCard;
