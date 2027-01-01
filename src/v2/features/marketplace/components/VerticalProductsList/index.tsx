import * as React from 'react';
import {
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import {FlatList, View, RefreshControl} from 'react-native';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import {useDispatch} from 'react-redux';

import ProductCard from 'src/v2/features/marketplace/components/ProductCard';
import {
  MarketplaceProductType,
  SearchItem,
  DigitalProductPlaceholder,
  ProductSourceType,
} from 'src/v2/features/marketplace/api/marketplace.types';
import {
  digitalSearchItemToCardInfo,
  initialPlaceHolders,
} from 'src/v2/features/marketplace/digital/util';
import api from 'urpay/api';
import MarketPlaceRoutesList from 'src/v2/features/marketplace/routes/RoutesList';
import type {ProductCardInfo} from 'src/v2/features/marketplace/components/ProductCard/types';
import {toggleWishlistItem} from 'src/v2/features/marketplace/digital/util/wishlistUtil';
import {getProductSourceType} from 'src/v2/features/marketplace/util';
import {SetToast} from 'urpay/redux/redux.actions';
import {isFulfilled} from 'src/v2/features/marketplace/digital/util';
import {ProductCardSkelton} from 'src/v2/features/marketplace/components/ProductCard/ProductCardSkelton';

import style from './styles';
import {marketplaceNavigate} from 'src/v2/features/marketplace/util';
import BottomSheet, {
  BottomSheetRef,
} from 'src/v2/components/organisms/bottomSheet';
import {getScreenHight} from 'urpay/utils/dimensionsUtil';
import ProductDetails from 'src/v2/features/marketplace/components/productDetails';

type VerticalProductsListProps = {
  containerStyles?: any;
  onRefresh?: () => void;
  isRefreshing?: boolean;
  onCartButtonPressed?: (item: ProductCardInfo) => void;
};
const VerticalProductsList = React.forwardRef<VerticalProductsListProps, any>(
  (
    {
      containerStyles,
      onRefresh,
      isRefreshing = false,
      onCartButtonPressed,
    }: VerticalProductsListProps,
    ref
  ) => {
    const [items, setItems] = useState<
      SearchItem[] | DigitalProductPlaceholder[]
    >(initialPlaceHolders);
    const [isLoading, setIsLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const [prodDetails, setProdDetails] = useState<{
      sku: string;
      childSku: string;
      itemName: string;
      productSourceType: ProductSourceType;
    }>();

    const dispatch = useDispatch();
    const styles = useStyle(style);
    const {AppStylesV2} = useTheme();
    const isFetching = useRef(false);
    const productDetailsRef = useRef<BottomSheetRef>(null);
    const SLIDER_HEIGHT = getScreenHight() * 0.8;
    const fetchItems = useCallback(
      async (pageNum = 1, isRefresh = false) => {
        if (isFetching.current) {
          return;
        }

        try {
          isFetching.current = true;
          setIsLoading(pageNum === 1);

          // Fetch both physical and digital products
          const [physicalProducts, digitalProducts] = await Promise.allSettled([
            api.API_Calls.Store.getProducts({
              search: {
                pageSize: 20,
                currentPage: pageNum,
                sortBy: 'best_seller',
                productType: MarketplaceProductType.Configurable,
                isPhysicalProduct: true,
              },
            }),
            api.API_Calls.Store.getProducts({
              search: {
                pageSize: 20,
                currentPage: pageNum,
                sortBy: 'best_seller',
                productType: MarketplaceProductType.Configurable,
                isPhysicalProduct: false,
              },
            }),
          ]);

          const physicalItems =
            isFulfilled(physicalProducts) && !physicalProducts?.value?.withError
              ? physicalProducts?.value?.products || []
              : [];

          const digitalItems =
            isFulfilled(digitalProducts) && !digitalProducts?.value?.withError
              ? digitalProducts?.value?.products || []
              : [];

          // Mix physical and digital products
          const allItems = [...physicalItems, ...digitalItems];

          if (isRefresh) {
            setItems(allItems);
          } else {
            setItems((prev) => [...prev, ...allItems]);
          }

          setHasMore(allItems.length === 20);
          setPage(pageNum);
        } catch (error) {
          dispatch(SetToast(api.getErrorMessage(error.errorCode), 'danger'));
        } finally {
          isFetching.current = false;
          setIsLoading(false);
        }
      },
      [dispatch]
    );

    useEffect(() => {
      fetchItems(1, true);
    }, [fetchItems]);

    useImperativeHandle(ref, () => ({refresh: () => fetchItems(1, true)}), [
      fetchItems,
    ]);

    const goToProductDetails = (item: ProductCardInfo, isNavigate = true) => {
      if (!item) {
        return;
      }

      const childSku = item?.child_sku ?? null;
      const sku = item.sku;

      if (!childSku && !sku) {
        return;
      }
      // sku: initialProductSku,
      // productSourceType: initialProductSourceType,
      // childSku,

      const productItem = {
        sku,
        childSku,
        itemName: item?.name,
        productSourceType: getProductSourceType({
          product_type: item.type_id,
          is_virtual_product: item.is_virtual_product,
        }),
      };
      if (isNavigate) {
        marketplaceNavigate(MarketPlaceRoutesList.PRODUCT_DETAILS, productItem);
      } else {
        onCartButtonPressed?.(productItem);
      }
    };

    const removeFromWishlist = useCallback(
      async (item: SearchItem | DigitalProductPlaceholder) => {
        await toggleWishlistItem(item);
      },
      []
    );
    useEffect(() => {
      if (prodDetails?.sku && prodDetails?.sku !== '') {
        productDetailsRef.current?.open();
      }
    }, [prodDetails]);

    const renderItem = ({
      item,
      index,
    }: {
      item: SearchItem | DigitalProductPlaceholder;
      index: number;
    }) => {
      if (item.placeholder) {
        return <ProductCardSkelton containerStyles={styles.card} />;
      }

      const cardInfo = digitalSearchItemToCardInfo(item);

      return (
        <ProductCard
          cardInfo={{
            ...cardInfo,
            priceLabel: 'neopStore.Vouchers.Label1',
          }}
          onPress={() => goToProductDetails(cardInfo)}
          containerStyles={styles.card}
          titleNumberOfLines={2}
          withHeartButton={true}
          onHeartButtonPressed={() => removeFromWishlist(item)}
          iconName="mpCartPlusV2"
          iconSize={16}
          productType={item.type_id}
          index={index}
          onCartButtonPressed={() => {
            goToProductDetails(cardInfo, false);
          }}
        />
      );
    };

    const handleRefresh = useCallback(() => {
      fetchItems(1, true);
      onRefresh?.();
    }, [fetchItems, onRefresh]);

    const handleLoadMore = useCallback(() => {
      if (!isLoading && hasMore) {
        fetchItems(page + 1, false);
      }
    }, [isLoading, hasMore, page, fetchItems]);

    const renderFooter = () => {
      if (!isLoading) {
        return null;
      }
      return (
        <View style={styles.loadingContainer}>
          {Array.from({length: 4}).map((_, index) => (
            <ProductCardSkelton key={index} containerStyles={styles.card} />
          ))}
        </View>
      );
    };

    return (
      <View style={[styles.container, containerStyles]}>
        <FlatList
          data={items}
          renderItem={renderItem}
          numColumns={2}
          keyExtractor={(item, index) =>
            item.placeholder
              ? `placeholder-${index}`
              : item.sku || `item-${index}`
          }
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.contentContainer}
          refreshControl={
            <RefreshControl
              refreshing={isRefreshing}
              onRefresh={handleRefresh}
              colors={[AppStylesV2.button_primary]}
              tintColor={AppStylesV2.button_primary}
            />
          }
          onEndReached={handleLoadMore}
          onEndReachedThreshold={0.5}
          ListFooterComponent={renderFooter}
          showsVerticalScrollIndicator={false}
          style={{backgroundColor: AppStylesV2.background_default}}
        />
      </View>
    );
  }
);

export default VerticalProductsList;
