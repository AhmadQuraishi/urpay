// @flow

import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import type {GetProductListConfig} from 'src/v2/features/marketplace/api/marketplace.types';
import {
  MarketplaceCategoryNames,
  MarketplaceProductType,
  ProductListSortBy,
  type MarketplaceCategoryProps,
  type SearchItem,
  ProductSourceType,
  type DigitalProductPlaceholder,
} from 'src/v2/features/marketplace/api/marketplace.types';
import useCartButton from 'src/v2/features/marketplace/hooks/useCartButton';
import MarketPlaceRoutesList from 'src/v2/features/marketplace/routes/RoutesList';
import {useFocusEffect, useNavigation, useRoute} from '@react-navigation/core';
import {useTranslation} from 'react-i18next';
import {useDispatch} from 'react-redux';
import {SetIsTabsShowing} from 'urpay/redux/redux.actions';
import {
  CATEGORY_SEARCH_SCREEN_COMPONENTS,
  type ProductsCategorySearchController,
} from './types';
import {
  addOrIncrementItemQuantity,
  getCart,
} from 'src/v2/features/marketplace/digital/util/cartUtil';
import {MarketplaceListingTemplate} from '../../digital/util/types';
import {navigateToProductListing} from '../../digital/util';

const useController = (): ProductsCategorySearchController => {
  const route = useRoute();
  const {t} = useTranslation();
  const {
    screenTitle = t('DigitalPro.AllCard.Header'),
    categoryId,
    mainCategoryId,
    urlKey,
    brandId,
    skuNotIn,
    filterOn,
    option: sortOption,
    productType,
    sortOrder,
    bestSellerRankFrom,
    sourceScreen = 'search',
    maxItemCount,
    amountFilter,
    productSourceType,
  } = route?.params ?? {};
  const [isOffersCategory, setIsOffersCategory] = useState<boolean>(
    urlKey?.toLowerCase() === MarketplaceCategoryNames.OFFERS
  );

  const resolveProductType = useCallback(
    (isOffers: boolean): string => {
      if (isOffers)
        return `${MarketplaceProductType.Simple},${MarketplaceProductType.Virtual}`;
      if (productSourceType === ProductSourceType.Digital)
        return MarketplaceProductType.Configurable;
      if (productSourceType === ProductSourceType.Physical)
        return MarketplaceProductType.Configurable;
      return MarketplaceProductType.Configurable;
    },
    [productSourceType]
  );

  const defaultProductListConfig = useMemo<GetProductListConfig>(
    () => ({
      keyword: undefined,
      categoryId: categoryId ? categoryId?.toString?.() : undefined,
      mainCategoryId: mainCategoryId,
      skuNotIn,
      pageSize: 12,
      filterOn: filterOn ?? ProductListSortBy.Price,
      sortOrder: sortOption ?? sortOrder ?? 'ASC',
      productType: resolveProductType(isOffersCategory),
      bestSellerRankFrom: bestSellerRankFrom ?? undefined,
      amountFilter: amountFilter ?? undefined,
      isPhysicalProduct: productSourceType
        ? productSourceType === ProductSourceType.Physical
        : undefined,
      brandId: brandId ? brandId?.toString?.() : undefined,
    }),
    [
      categoryId,
      skuNotIn,
      filterOn,
      sortOption,
      sortOrder,
      resolveProductType,
      bestSellerRankFrom,
      amountFilter,
      productSourceType,
      brandId,
    ]
  );

  const [productListConfiguration, setProductListConfiguration] =
    useState<GetProductListConfig>(defaultProductListConfig);

  const [searchItemsCount, setSearchItemsCount] = useState<number | null>(null);
  const onSearchCompleted = useCallback(
    ({total_count}: {total_count: number | null}) => {
      setSearchItemsCount(total_count);
    },
    []
  );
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
    setProductListConfiguration(defaultProductListConfig);
  }, [defaultProductListConfig]);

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

  const onCategoryPressed = useCallback(
    ({id, custom_attributes}: MarketplaceCategoryProps) => {
      const newCategoryId =
        productListConfiguration?.categoryId?.toString?.() === id?.toString?.()
          ? mainCategoryId
          : id;

      const newCategoryUrl = custom_attributes?.find?.(
        (attr) => attr?.attribute_code === 'url_key'
      )?.value;

      const isOffersCategoryPressed =
        newCategoryUrl?.toLowerCase() === MarketplaceCategoryNames.OFFERS;

      setIsOffersCategory(isOffersCategoryPressed);
      setProductListConfiguration({
        ...productListConfiguration,
        categoryId: newCategoryId,
        brandId: !newCategoryId ? undefined : productListConfiguration.brandId,
        productType: resolveProductType(isOffersCategoryPressed),
      });
    },
    [productListConfiguration, resolveProductType]
  );

  const setSelectedBrand = useCallback(
    ({id}: string) => {
      setProductListConfiguration({
        ...productListConfiguration,
        brandId:
          productListConfiguration?.brandId?.toString?.() === id?.toString?.()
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
        ...(productListConfiguration ?? {}),
        keyword: keyword,
      });
    },
    [productListConfiguration]
  );

  const goToSort = useCallback(() => {
    navigation.navigate(MarketPlaceRoutesList.SEARCH_SORT, {
      sourceScreen: MarketPlaceRoutesList.CATEGORY_SEARCH,
      prevSelectedOption: productListConfiguration?.sortOrder ?? 'ASC',
      prevAmountFilter: productListConfiguration?.amountFilter ?? undefined,
      prevRouteParams: {...route.params, ...productListConfiguration},
    });
  }, [navigation, productListConfiguration, route.params]);

  const onRefresh = useCallback(async () => {
    await productListComponentRef.current?.refresh?.();
  }, []);

  const onSearchBarPressed = useCallback(() => {
    if (sourceScreen === MarketplaceListingTemplate.ALL_PHYSICAL) {
      navigateToProductListing(
        navigation,
        MarketplaceListingTemplate.SEARCH,
        {},
        true
      );
    }
  }, [sourceScreen, navigation]);

  return {
    screenTitle,
    screenComponents: CATEGORY_SEARCH_SCREEN_COMPONENTS,
    productListConfiguration,
    productListComponentRef,
    endActions,
    sourceScreen,
    maxItemCount,
    productSourceType,
    searchItemsCount,
    t,
    onCategoryPressed,
    setSelectedBrand,
    setSearchKeyword,
    goToSort,
    onRefresh,
    onCartButtonPressed,
    onSearchBarPressed,
    onSearchCompleted,
  };
};

export default useController;
