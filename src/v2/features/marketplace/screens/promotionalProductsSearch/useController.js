// @flow

import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import type {GetProductListConfig} from 'src/v2/features/marketplace/api/marketplace.types';
import {
  MarketplaceProductType,
  ProductListSortBy,
  type SearchItem,
} from 'src/v2/features/marketplace/api/marketplace.types';
import useCartButton from 'src/v2/features/marketplace/hooks/useCartButton';
import MarketPlaceRoutesList from 'src/v2/features/marketplace/routes/RoutesList';
import {useFocusEffect, useNavigation, useRoute} from '@react-navigation/core';
import {useTranslation} from 'react-i18next';
import {useDispatch} from 'react-redux';
import {SetIsTabsShowing} from 'urpay/redux/redux.actions';
import type {PromotionalProductsSearchController} from './types';
import {
  addOrIncrementItemQuantity,
  getCart,
} from 'src/v2/features/marketplace/digital/util/cartUtil';
import type {DigitalProductPlaceholder} from '../../api/marketplace.types';
import {MARKETPLACE_PROMOTIONAL_SCREEN_COMPONENTS} from './types';

const useController = (): PromotionalProductsSearchController => {
  const route = useRoute();
  const {t} = useTranslation();
  const {
    screenTitle = t('DigitalPro.AllCard.Header'),
    categoryId,
    skuNotIn,
    filterOn,
    productType,
    sortOrder,
    option: sortOption,
    bestSellerRankFrom,
    sourceScreen = 'search',
    maxItemCount,
    amountFilter,
  } = route?.params ?? {};
  const [productListConfiguration, setProductListConfiguration] =
    useState<GetProductListConfig>({
      keyword: undefined,
      categoryId: categoryId ? categoryId?.toString?.() : undefined,
      skuNotIn,
      pageSize: 12,
      filterOn: filterOn ?? ProductListSortBy.Price,
      sortOrder: sortOrder ?? 'ASC',
      productType: productType ?? MarketplaceProductType.Configurable,
      bestSellerRankFrom: bestSellerRankFrom ?? undefined,
      amountFilter: amountFilter ?? undefined,
    });

  const navigation = useNavigation();

  const cartButton = useCartButton();
  const dispatch = useDispatch();
  const productListComponentRef = useRef(null);

  useFocusEffect(
    useCallback(() => {
      dispatch(SetIsTabsShowing(false));
    }, [])
  );

  useEffect(() => {
    setProductListConfiguration({
      keyword: undefined,
      categoryId: categoryId ? categoryId?.toString?.() : undefined,
      skuNotIn,
      pageSize: 12,
      filterOn: filterOn ?? ProductListSortBy.Price,
      sortOrder: sortOption ?? sortOrder ?? 'ASC',
      productType: productType ?? MarketplaceProductType.Configurable,
      bestSellerRankFrom,
      amountFilter: amountFilter ?? undefined,
    });
  }, [
    categoryId,
    skuNotIn,
    filterOn,
    productType,
    sortOrder,
    bestSellerRankFrom,
    amountFilter,
    sortOption,
  ]);

  const endActions = useMemo(() => {
    return [
      {
        icon: 'dmpV2#WishActive',
        onPress: () => {
          navigation.navigate(MarketPlaceRoutesList.WISHLIST);
        },
        viewStyles: {marginHorizontal: 4},
      },
      {...(cartButton: any)},
    ];
  }, [cartButton.badge]);

  const setSelectedCategory = useCallback(
    ({id}: {id: string, name: string}) => {
      setProductListConfiguration({
        ...productListConfiguration,
        categoryId:
          productListConfiguration?.categoryId?.toString?.() ===
          id?.toString?.()
            ? undefined
            : id,
      });
    },
    [productListConfiguration]
  );
  const onCartButtonPressed = useCallback(
    async (item: SearchItem | DigitalProductPlaceholder | null) => {
      await addOrIncrementItemQuantity(item?.sku ?? '').catch((e) => e);
      await getCart();
    },
    []
  );

  const setSearchKeyword = useCallback(
    (keyword: string) => {
      setProductListConfiguration({
        ...productListConfiguration,
        keyword: keyword,
      });
    },
    [productListConfiguration]
  );

  const goToSort = useCallback(() => {
    navigation.navigate(MarketPlaceRoutesList.SEARCH_SORT, {
      sourceScreen: MarketPlaceRoutesList.PROMOTIONAL_PRODUCT_SEARCH,
      prevSelectedOption: productListConfiguration?.sortOrder ?? 'ASC',
      prevAmountFilter: productListConfiguration?.amountFilter ?? undefined,
      prevRouteParams: route.params,
    });
  }, [
    productListConfiguration?.sortOrder,
    productListConfiguration?.amountFilter,
  ]);

  const onRefresh = useCallback(async () => {
    await productListComponentRef.current?.refresh?.();
  }, []);

  return {
    screenTitle,
    screenComponents: MARKETPLACE_PROMOTIONAL_SCREEN_COMPONENTS,

    productListConfiguration,
    productListComponentRef,
    endActions,
    sourceScreen,
    maxItemCount,

    t,
    setSelectedCategory,
    setSearchKeyword,
    goToSort,
    onRefresh,
    onCartButtonPressed,
  };
};

export default useController;
