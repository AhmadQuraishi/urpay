import {useCallback, useMemo, useRef, useState} from 'react';
import {GetProductListConfig} from 'src/v2/features/marketplace/api/marketplace.types';
import {
  MarketplaceProductType,
  ProductListSortBy,
  MarketplaceCategoryProps,
} from 'src/v2/features/marketplace/api/marketplace.types';
import MarketPlaceRoutesList from 'src/v2/features/marketplace/routes/RoutesList';
import {useFocusEffect, useNavigation, useRoute} from '@react-navigation/core';
import {useTranslation} from 'react-i18next';
import {useDispatch} from 'react-redux';
import {SetIsTabsShowing} from 'urpay/redux/redux.actions';
import {SEARCH_SCREEN_COMPONENTS} from './types';
import {MarketplaceProductsListRef} from 'src/v2/features/marketplace/components/MarketplaceProductsList';

//mhd TODO rename the below to ProductPlaceholder
const BASE_SEARCH_CONFIGURATION: GetProductListConfig = {
  keyword: undefined,
  pageSize: 12,
  filterOn: ProductListSortBy.Price,
  sortOrder: 'ASC',
  productType: MarketplaceProductType.Configurable,
};

const useController = () => {
  const route = useRoute();
  const {t} = useTranslation();
  const {
    sourceScreen = 'search',
    categoryId,
    categoryName,
    isVirtual,
  } = route?.params as {
    screenTitle: string;
    sourceScreen: string;
    categoryId: string;
    categoryName: string;
    isVirtual: boolean;
  };

  const [isLoading, setIsLoading] = useState(false);

  const [searchItemsCount, setSearchItemsCount] = useState<number | null>(null);
  const [searchKeyword, setSearchKeyword] = useState<string | undefined>(
    undefined
  );
  const navigation = useNavigation();

  const dispatch = useDispatch();
  const productListComponentRef = useRef<MarketplaceProductsListRef>(null);

  useFocusEffect(
    useCallback(() => {
      dispatch(SetIsTabsShowing(false));
    }, [dispatch])
  );

  const onRefresh = useCallback(async () => {
    setIsLoading(true);
    await productListComponentRef.current?.refresh?.();
    setIsLoading(false);
  }, []);

  const onCategorySelected = useCallback(
    (category: MarketplaceCategoryProps) => {
      const urlKey = category?.custom_attributes?.find?.(
        (attr) => attr?.attribute_code === 'url_key'
      )?.value;

      navigation.navigate(MarketPlaceRoutesList.CATEGORY_SEARCH, {
        categoryId: category.id,
        urlKey: urlKey,
      });
    },
    []
  );

  const onSearchCompleted = useCallback(
    ({total_count}: {total_count: number | null}) => {
      setSearchItemsCount(total_count);
    },
    []
  );

  const screenTitle = useMemo(() => {
    if (isVirtual === undefined) {
      return 'neopStore.Search.Header';
    } else if (isVirtual) {
      return 'neopStore.Vouchers.Header';
    }
    return 'neopStore.Electronics.Header';
  }, [isVirtual, t]);

  return {
    screenTitle,
    screenComponents: SEARCH_SCREEN_COMPONENTS,
    BASE_SEARCH_CONFIGURATION,
    productListComponentRef,
    sourceScreen,
    searchItemsCount,
    isLoading,
    searchKeyword,
    categoryInfo: {
      value: categoryId,
      label: categoryName,
      isVirtual,
    },
    t,
    onRefresh,
    onCategorySelected,
    onSearchCompleted,
    setSearchKeyword,
  };
};

export default useController;
