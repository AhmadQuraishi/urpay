import React from 'react';
import {
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react';
import API from 'urpay/api';
import type {MarketplaceProductsListProps, ProductCardParams} from './types';
import {
  MarketplaceProductType,
  type SearchItem,
  type DigitalProductPlaceholder,
  type GetProductListConfig,
} from 'src/v2/features/marketplace/api/marketplace.types';
import ProductCard from 'src/v2/features/marketplace/components/ProductCard';
import {digitalSearchItemToCardInfo} from 'src/v2/features/marketplace/digital/util';
import {useNavigation} from '@react-navigation/core';
import MarketPlaceRoutesList from 'src/v2/features/marketplace/routes/RoutesList';
import {getProductSourceType} from 'src/v2/features/marketplace/util';
import {useSelector} from 'react-redux';
import {getDMPGiftModeProps} from 'urpay/redux/redux.selectors';
import ScreenListView, {
  ListViewRequest,
  ListViewResponse,
} from 'src/v2/components/organisms/screenListView';
import EmptyView from 'src/v2/components/molecules/emptyView';

type ProductCardRowProps = {
  item: SearchItem | DigitalProductPlaceholder;
  index: number;
  iconName?: string;
  iconSize?: number;
  priceLabel?: string;
  onCartButtonPressed: (
    item: SearchItem | DigitalProductPlaceholder
  ) => Promise<void> | void;
  onPress: (item: SearchItem | DigitalProductPlaceholder | null) => void;
};

const ProductCardRow = React.memo(
  ({
    item,
    index,
    iconName,
    iconSize,
    priceLabel,
    onCartButtonPressed,
    onPress,
  }: ProductCardRowProps) => {
    const cardInfo = digitalSearchItemToCardInfo(item);
    return (
      <ProductCard
        index={index}
        cardInfo={{...cardInfo, priceLabel}}
        iconName={iconName}
        iconSize={iconSize}
        onCartButtonPressed={() => onCartButtonPressed(item)}
        onPress={() => onPress(item)}
        titleNumberOfLines={1}
      />
    );
  }
);

export interface MarketplaceProductsListRef {
  refresh: () => void;
}
const MarketplaceProductsList = React.forwardRef<
  MarketplaceProductsListRef,
  MarketplaceProductsListProps
>(
  (
    {
      productsConfiguration,
      iconName,
      iconSize,
      onCartButtonPressed,
      onSearchResultsChanged,
      onProductCardPress,
    }: MarketplaceProductsListProps,
    ref
  ) => {
    const giftMode = useSelector(getDMPGiftModeProps);
    const [version, setVersion] = useState(0);
    const didMount = useRef(false);
    const navigation = useNavigation();

    const fetchData = useCallback(
      async (
        request?: ListViewRequest
      ): Promise<
        ListViewResponse<{
          item: SearchItem | DigitalProductPlaceholder;
          index: number;
        }>
      > => {
        const offset = request?.pagination?.offset || 0;
        const isCompleted = request?.pagination?.isCompleted || false;

        if (isCompleted) {
          return {
            data: [],
            pagination: undefined,
          };
        }
        const {
          keyword,
          pageSize = 8,
          categoryId,
          mainCategoryId,
          brandId,
          filterOn,
          productType,
          sortOrder,
          bestSellerRankFrom,
          skuNotIn,
          isPhysicalProduct,
          amountFilter,
        }: GetProductListConfig = productsConfiguration ?? {};
        const currentPage = (offset > 0 ? offset : 0) + 1;
        const {products: apiProducts, total_count} =
          await API.API_Calls.Store.getProducts({
            search: {
              name: keyword,
              pageSize,
              currentPage,
              categoryId: categoryId ?? mainCategoryId,
              brandId,
              sortBy: filterOn,
              productType: productType,
              sortOrder,
              bestSellerRankFrom,
              skuNotIn,
              isPhysicalProduct: !giftMode?.isGiftMode && isPhysicalProduct,
              maxPrice: amountFilter?.max,
              minPrice: amountFilter?.min,
            },
          });

        onSearchResultsChanged?.({total_count: total_count ?? 0});
        const data = apiProducts?.map((item, index) => ({
          item,
          index,
        }));
        return {
          data,
          pagination: {
            limit: pageSize,
            offset: offset + 1,
            count: total_count,
            total: total_count,
            isCompleted:
              pageSize * (offset > 0 ? offset : 1) >= total_count,
          },
        };
      },
      [giftMode, onSearchResultsChanged, productsConfiguration]
    );

    useEffect(() => {
      if (!didMount.current) {
        didMount.current = true;
        return;
      }
      setVersion((v) => v + 1);
    }, [productsConfiguration]);

    const refresh = useCallback(async () => {
      setVersion((v) => v + 1);
    }, []);

    useImperativeHandle(ref, () => ({
      refresh,
    }));

    const goToProductDetails = useCallback(
      (item: SearchItem | DigitalProductPlaceholder | null) => {
        if (!item) {
          return;
        }
        const childSku = item?.child_sku ?? null;
        const sku =
          productsConfiguration?.productType !==
          MarketplaceProductType.Configurable
            ? item?.sku
            : undefined;

        if (!childSku && !sku) {
          return;
        }
        const productObj: ProductCardParams = {
          sku: sku,
          childSku: childSku,
          itemName: item?.name ?? '',
          productSourceType: getProductSourceType({
            is_virtual_product: item.is_virtual_product,
          }),
        };
        if (onProductCardPress) {
          onProductCardPress(productObj);
          return;
        }
        navigation.navigate(MarketPlaceRoutesList.PRODUCT_DETAILS, productObj);
      },
      [navigation, onProductCardPress, productsConfiguration?.productType]
    );
    const handleAddToCart = useCallback(
      (item: SearchItem | DigitalProductPlaceholder): Promise<void> | void => {
        if (onCartButtonPressed) {
          return Promise.resolve(onCartButtonPressed(item));
        }
        return Promise.resolve(goToProductDetails(item));
      },
      [goToProductDetails, onCartButtonPressed]
    );

    const renderItem = useCallback(
      ({
        item,
        index,
      }: {
        item: SearchItem | DigitalProductPlaceholder;
        index: number;
      }) => {
        return (
          <ProductCardRow
            item={item}
            index={index}
            iconName={iconName}
            iconSize={iconSize}
            priceLabel={
              productsConfiguration?.productType ===
              MarketplaceProductType.Configurable
                ? 'neopStore.Vouchers.Label1'
                : undefined
            }
            onCartButtonPressed={handleAddToCart}
            onPress={goToProductDetails}
          />
        );
      },
      [
        goToProductDetails,
        handleAddToCart,
        iconName,
        iconSize,
        productsConfiguration?.productType,
      ]
    );

    const emptyView = useMemo(
      () => (
        <EmptyView
          titleKey={{key: 'neopStore.Results.Title'}}
          subTitleKey={{key: 'neopStore.Results.Description'}}
          iconName="mpSearchV2"
          iconSize={50}
        />
      ),
      []
    );

    return (
      <ScreenListView
        fetchData={fetchData}
        renderItem={renderItem}
        version={String(version)}
        numberOfColumns={2}
        emptyView={emptyView}
      />
    );
  }
);

export default React.memo(MarketplaceProductsList);
