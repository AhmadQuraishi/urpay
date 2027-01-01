import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useCallback, useEffect, useRef, useState} from 'react';
import {Animated, FlatList, ScrollView, View} from 'react-native';
import type {DigitalProductDetailsAnimatedContentProps} from './types';
import DigitalStoreFrontProductCarousel from 'src/v2/features/marketplace/digital/components/DigitalStoreFrontProductCarousel';
import ProductDetailsCard from 'src/v2/features/marketplace/components/productDetailsCard';
import style from './styles';
import {Util} from 'src/util';
import type {ScrollEvent} from 'react-native/Libraries/Types/CoreEventTypes';
import StoreFrontButton from 'src/v2/features/marketplace/digital/components/StoreFrontButton';
import type {
  DigitalStoreFront,
  DigitalProductPlaceholder,
} from 'src/v2/features/marketplace/api/marketplace.types';
import StoreFrontButtonSkeleton from 'src/v2/features/marketplace/digital/components/StoreFrontButton/StoreFrontButtonSkeleton';
import {useStyle} from 'src/Theme/useStyle';

const SCREEN_HEIGHT = Util.Functions.GetDeviceDimensions().height;
const SCROLL_VIEW_HEIGHT = SCREEN_HEIGHT * 0.96;
const INNER_SCROLL_MINIMUM_HEIGHT = 200;
const MAIN_SCROLL_DISABLE_THRESHOLD = 10;

const DigitalProductDetailsAnimatedContent = ({
  storeFrontProducts,
  focusedProductIndex,
  onProductFocusedChanged,
  productDetails,
  selectedStoreFrontCode,
  onSelectStoreFrontCode,
  storeFronts,
  addQuantity,
  quantity,
  productDetailsMapping,
  offerDetails,
  onSharePressed,
  zainVoice,
}: DigitalProductDetailsAnimatedContentProps): React.ReactNode => {
  const styles = useStyle(style);
  const productCardScrollViewRef = useRef(null);
  const productsCarouselRef = useRef(null);
  const [innerScrollEnabled, setInnerScrollEnabled] = useState(false);
  const [showStoreFrontButtons, setShowStoreFrontButtons] = useState(true);
  const mainScrollViewRef = useRef<any>(null);

  const animatedTranslation = React.useRef(new Animated.Value(0)).current;
  const innerScrollViewContentHeight = React.useRef(0);

  useEffect(() => {
    if (storeFrontProducts) {
      productsCarouselRef?.current?.scrollTo?.(0, null, false);
      productsCarouselRef?.current?.scrollTo?.(
        focusedProductIndex,
        null,
        false
      );
      productsCarouselRef?.current?.onSnapToItem?.(focusedProductIndex ?? 0);
    }
  }, [storeFrontProducts]);

  const renderStoreFrontButton = useCallback(
    ({item, index}: {item: DigitalStoreFront | DigitalProductPlaceholder}) => {
      if (!item || item.placeholder) {
        return (
          <StoreFrontButtonSkeleton
            index={index}
            {...getTestId(
              'StoreFrontButtonSkeleton.ead45eb6-c453-4b4d-9d4d-81c8a0b97e0a.' +
                index
            )}
          />
        );
      }
      return (
        <StoreFrontButton
          {...getTestId(
            'StoreFrontButton.ed6bbdd6-36ab-4a3d-85f6-abcab11e5d15'
          )}
          text={item?.label ?? ''}
          imageUrl={item?.swatch_url ?? ''}
          onPress={() => onSelectStoreFrontCode(item?.code ?? '')}
          isSelected={selectedStoreFrontCode === item.code}
          index={index}
        />
      );
    },
    [onSelectStoreFrontCode, selectedStoreFrontCode]
  );

  const onScroll = useCallback(
    (event: ScrollEvent) => {
      const {y} = event.nativeEvent.contentOffset;
      animatedTranslation.setValue(y);
      if (y >= 20) {
        setShowStoreFrontButtons(false);
      } else {
        setShowStoreFrontButtons(true);
      }
    },
    [animatedTranslation]
  );

  const onMomentumScrollEnd = useCallback((event: ScrollEvent) => {
    const {y} = event.nativeEvent.contentOffset;
    const shouldDisableMainScrollViewScrolling =
      SCROLL_VIEW_HEIGHT - innerScrollViewContentHeight.current <=
      INNER_SCROLL_MINIMUM_HEIGHT;
    if (
      y >= MAIN_SCROLL_DISABLE_THRESHOLD &&
      shouldDisableMainScrollViewScrolling
    ) {
      setInnerScrollEnabled(true);
    } else if (y <= 0) {
      setInnerScrollEnabled(false);
      productCardScrollViewRef?.current?.scrollTo?.({
        x: 0,
        y: 0,
        animated: false,
      });
    }
  }, []);

  const innerScrollViewOnScroll = useCallback((event: ScrollEvent) => {
    const {y} = event.nativeEvent.contentOffset;
    if (y <= 0) {
      setInnerScrollEnabled(false);
      mainScrollViewRef?.current?.scrollTo?.({x: 0, y: 0, animated: true});
      productCardScrollViewRef?.current?.scrollTo?.({
        x: 0,
        y: 0,
        animated: false,
      });
    }
  }, []);

  const onInnerScrollContentSizeChange = useCallback(
    (contentWidth: number, contentHeight: number) => {
      innerScrollViewContentHeight.current = contentHeight;
    },
    []
  );

  return (
    <View
      {...getTestId('View.24acb28f-0acf-413d-b959-620433ac376b')}
      style={styles.mainContainer}>
      <View
        {...getTestId('View.df1f3793-8b5a-4f10-bf98-4751e74975c6')}
        style={{
          zIndex: 100,
          opacity: showStoreFrontButtons ? 1 : 0,
        }}>
        <FlatList
          {...getTestId('FlatList.cd51acb4-2306-4bb2-b90d-4cda50808841')}
          data={storeFronts ?? [{placeholder: true}]}
          renderItem={renderStoreFrontButton}
          horizontal={true}
          style={styles.flatList}
          contentContainerStyle={styles.flatListContent}
          scrollEnabled={storeFronts && storeFronts?.length > 0}
        />
      </View>
      <ScrollView
        {...getTestId('ScrollView.9a8a0be3-ebaa-43af-b281-20bca3cfbf14')}
        ref={mainScrollViewRef}
        style={styles.scrollViewContainer}
        contentContainerStyle={[
          styles.contentContainerStyle,
          {
            height: SCROLL_VIEW_HEIGHT,
          },
        ]}
        scrollEnabled={!innerScrollEnabled}
        onScroll={onScroll}
        onMomentumScrollEnd={onMomentumScrollEnd}
        scrollEventThrottle={16}
        snapToInterval={100}
        decelerationRate="fast">
        <Animated.View
          {...getTestId('Animated.View.10ece78e-3cca-42c5-b362-77e630597b5f')}
          style={[
            !Array.isArray(storeFrontProducts)
              ? {}
              : {
                  transform: [
                    {
                      scale: animatedTranslation.interpolate({
                        inputRange: [0, 80],
                        outputRange: [1.3, 1],
                        extrapolate: 'clamp',
                      }),
                    },
                  ],
                },
          ]}>
          <DigitalStoreFrontProductCarousel
            {...getTestId(
              'DigitalStoreFrontProductCarousel.077ab6ee-aa05-4cf8-91fa-52ac12848e9f'
            )}
            key={selectedStoreFrontCode}
            products={storeFrontProducts}
            selectedIndex={focusedProductIndex}
            onProductFocusedChanged={onProductFocusedChanged}
            ref={productsCarouselRef}
            productDetailsMapping={productDetailsMapping}
          />
        </Animated.View>
        <View
          style={[
            styles.content,
            !showStoreFrontButtons && styles.noPaddingTop,
          ]}>
          <ProductDetailsCard
            {...getTestId(
              'DigitalProductDetailsCard.bf932287-91c7-4fc5-b5f2-4f286d0b4fcd'
            )}
            scrollViewRef={productCardScrollViewRef}
            product={productDetails}
            scrollEnabled={innerScrollEnabled}
            onScroll={innerScrollViewOnScroll}
            quantity={quantity}
            addQuantity={addQuantity}
            onContentSizeChange={onInnerScrollContentSizeChange}
            onSharePressed={onSharePressed}
            offerDetails={offerDetails}
            zainVoice={zainVoice}
          />
        </View>
      </ScrollView>
    </View>
  );
};

export default DigitalProductDetailsAnimatedContent;
