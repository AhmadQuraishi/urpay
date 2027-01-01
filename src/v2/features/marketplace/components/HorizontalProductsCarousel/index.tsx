import * as React from 'react';
import {useCallback, useEffect, useImperativeHandle} from 'react';
import style from './styles';
import type {HorizontalProductsCarouselProps} from './types';

import {useTranslation} from 'react-i18next';
import ProductCard from 'src/v2/features/marketplace/components/ProductCard';
import {
  MarketplaceProductType,
  type SearchItem,
  type DigitalProductPlaceholder,
  type GetProductListConfig,
} from 'src/v2/features/marketplace/api/marketplace.types';
import {
  digitalSearchItemToCardInfo,
  initialPlaceHolders,
} from 'src/v2/features/marketplace/digital/util';
import api from 'urpay/api';
import MarketPlaceRoutesList from 'src/v2/features/marketplace/routes/RoutesList';
import type {ProductCardInfo} from 'src/v2/features/marketplace/components/ProductCard/types';
import {toggleWishlistItem, getWishlistItems} from 'src/v2/features/marketplace/digital/util/wishlistUtil';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import DigitalCardsSlider from 'src/v2/features/marketplace/digital/components/DigitalCardsSlider';
import {
  getProductSourceType,
  marketplaceNavigate,
} from 'src/v2/features/marketplace/util';
import {SetToast} from 'urpay/redux/redux.actions';
import {useDispatch, useSelector} from 'react-redux';
import {isFulfilled} from 'src/v2/features/marketplace/digital/util';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import Text from 'src/v2/components/atoms/text';
import View from 'src/v2/components/atoms/view';
import {getDMPGiftModeProps} from 'urpay/redux/redux.selectors';

const HorizontalProductsCarousel = React.forwardRef<
  any,
  HorizontalProductsCarouselProps
>(
  (
    {
      onViewMore,
      configuration,
      title,
      addToCart,
      containerStyles,
      mainWrapper,
      withHeartIcon = true,
      gap,
    }: HorizontalProductsCarouselProps,
    ref
  ) => {
    const [items, setItems] = React.useState<
      SearchItem[] | DigitalProductPlaceholder[]
    >(initialPlaceHolders);

    const giftMode = useSelector(getDMPGiftModeProps);
    const dispatch = useDispatch();
    const styles = useStyle(style);
    const {AppStylesV2} = useTheme();
    const {t} = useTranslation();
    const isFetching = React.useRef(false);
    const isAddingToCart = React.useRef(false);
    const isConfigurable = React.useMemo(() => {
      const _types = Array.isArray(configuration)
        ? configuration?.[0]?.productType
        : configuration?.productType;
      return Array.isArray(_types)
        ? _types.includes(MarketplaceProductType.Configurable)
        : _types === MarketplaceProductType.Configurable;
    }, [configuration]);

    const fetchItems = useCallback(async () => {
      if (isFetching.current) {
        return;
      }
      try {
        isFetching.current = true;
        const listOfConfigurations = Array.isArray(configuration)
          ? configuration
          : [configuration];
        const searchRequests = listOfConfigurations.map(
          (_configuration: GetProductListConfig | void) => {
            if (_configuration) {
              return api.API_Calls.Store.getProducts({
                search: {
                  pageSize: _configuration?.pageSize,
                  currentPage: 1,
                  categoryId: _configuration?.categoryId,
                  sortBy: _configuration?.filterOn,
                  productType: _configuration?.productType,
                  sortOrder: _configuration?.sortOrder,
                  skuNotIn: _configuration?.skuNotIn,
                  // bestSellerRankFrom: _configuration?.bestSellerRankFrom,
                  isPhysicalProduct:
                    !giftMode?.isGiftMode && _configuration?.isPhysicalProduct,
                },
              });
            }
            return undefined;
          }
        );

        const searchResponses = await Promise.allSettled(searchRequests);
        const searchResponseItems = searchResponses.map((searchResponse) => {
          if (isFulfilled(searchResponse)) {
            if (searchResponse?.value?.withError) {
              dispatch(
                SetToast(
                  api.getErrorMessage(searchResponse?.value?.errorCode),
                  'danger'
                )
              );
              return [];
            }
            const {products = []} = searchResponse?.value ?? {};
            return products;
          } else {
            return [];
          }
        });
        setItems(searchResponseItems?.flat?.() ?? []);
      }catch(e){
        console.log("get bought together",e)
      }finally {
        isFetching.current = false;
      }
    }, [configuration, dispatch]);

    useEffect(() => {
      if (configuration) {
        fetchItems();
        getWishlistItems(undefined, false, undefined);
      }
    }, [fetchItems, configuration]);

    useImperativeHandle(
      ref,
      () => ({
        refresh: fetchItems,
      }),
      [fetchItems]
    );

    const goToProductDetails = (item: ProductCardInfo) => {
      if (!item) {
        return;
      }

      const childSku = item?.child_sku ?? null;
      const sku = isConfigurable ? undefined : item.sku;

      if (!childSku && !sku) {
        return;
      }
      marketplaceNavigate(MarketPlaceRoutesList.PRODUCT_DETAILS, {
        sku,
        childSku,
        itemName: item?.name,
        productSourceType: getProductSourceType({
          product_type: item.type_id,
          is_virtual_product: item.is_virtual_product,
        }),
      });
    };

    const onAddToCartPress = useCallback(
      async (sku: string) => {
        if (isAddingToCart.current) {
          return;
        }
        try {
          if (addToCart) {
            isAddingToCart.current = true;
            await addToCart(sku);
          }
        } finally {
          isAddingToCart.current = false;
        }
      },
      [addToCart]
    );

    const removeFromWishlist = useCallback(
      async (item: SearchItem | DigitalProductPlaceholder) => {
        // if (item.placeholder) {
        //   return;
        // }
        await toggleWishlistItem(item);
        fetchItems();
      },
      [fetchItems]
    );

    const renderItem = ({
      item,
      index,
    }: {
      item: SearchItem | DigitalProductPlaceholder;
      index: number;
    }) => {
      const cardInfo = digitalSearchItemToCardInfo(item);

      return (
        <ProductCard
          cardInfo={{
            ...cardInfo,
            priceLabel: isConfigurable
              ? 'neopStore.Vouchers.Label1'
              : undefined,
          }}
          onPress={() => goToProductDetails(cardInfo)}
          containerStyles={styles.card}
          titleNumberOfLines={1}
          // withHeartButton={!isConfigurable && withHeartIcon}
          withHeartButton={withHeartIcon}
          onCartButtonPressed={onAddToCartPress}
          onHeartButtonPressed={() => removeFromWishlist(item)}
          iconName={isConfigurable ? 'Cart' : 'V1#Plus'}
          iconSize={16}
          productType={item?.type_id}
          index={index}
        />
      );
    };

    if (Array.isArray(items) && items.length === 0) {
      return null;
    }

    return (
      <View style={[styles.container, mainWrapper]}>
        {onViewMore && title && title !== '' && (
          <TouchableOpacity onPress={onViewMore} style={styles.flexRow}>
            <Text
              label={title}
              textSize="XL"
              color={AppStylesV2.content_heading}
            />
          </TouchableOpacity>
        )}
        <View style={[styles.pt16, containerStyles]}>
          <DigitalCardsSlider<SearchItem[] | DigitalProductPlaceholder[]>
            data={items}
            renderItem={renderItem}
            gap={gap}
          />
        </View>
      </View>
    );
  }
);

export default HorizontalProductsCarousel;
