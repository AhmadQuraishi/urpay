import {useFocusEffect, useNavigation} from '@react-navigation/core';
import * as React from 'react';
import {useCallback, useMemo} from 'react';
import {useTranslation} from 'react-i18next';
import {useDispatch} from 'react-redux';
import {getWishlistItems} from 'src/v2/features/marketplace/digital/util/wishlistUtil';
import {SetIsTabsShowing} from 'urpay/redux/redux.actions';
import MarketPlaceRoutesList from 'src/v2/features/marketplace/routes/RoutesList';
import {MarketPlaceLandingScreenComponents, ProductsItems} from './types';
import {navigateToProductListing} from 'src/v2/features/marketplace/digital/util';
import {MarketplaceListingTemplate} from 'src/v2/features/marketplace/digital/util/types';
import {getCart} from 'src/v2/features/marketplace/digital/util/cartUtil';
import {SetToast} from 'urpay/redux/redux.actions';
import Clipboard from '@react-native-clipboard/clipboard';
import useDefaultDeliveryAddress from 'src/v2/features/marketplace/physical/hooks/useDefaultDeliveryAddress';
import {
  GetProductListConfig,
  MarketplaceProductType,
  ProductSourceType,
  SearchItem,
} from 'src/v2/features/marketplace/api/marketplace.types';
import {resetDmpWishlist} from 'urpay/redux/redux.actions/dmpWishlist';
import {BottomSheetRef} from 'src/v2/components/organisms/bottomSheet';
import {
  endGiftMode,
  getGiftModeCachedData,
  getProductSourceType,
  marketplaceNavigate,
} from 'src/v2/features/marketplace/util';
import api from 'urpay/api';
import {
  ListViewRequest,
  ListViewResponse,
} from 'src/v2/components/organisms/screenListView';
import {ProductCardInfo} from 'src/v2/features/marketplace/components/ProductCard/types';

const useController = () => {
  const dispatch = useDispatch();
  const {
    hasDefaultDeliveryAddress,
    locationName,
    streetNameEn,
    updateDefaultDeliveryAddress,
  } = useDefaultDeliveryAddress();

  const [productDetailsData, setProductDetailsData] = React.useState<{
    sku?: string;
    childSku?: string;
    itemName?: string;
    productSourceType?: ProductSourceType;
  }>();
  const navigation = useNavigation();
  const productDetailsRef = React.useRef<BottomSheetRef>(null);
  const [isRefreshing, setIsRefreshing] = React.useState(false);

  const [displayLocationName, setDisplayLocationName] =
    React.useState(locationName);
  const [isPromoAnimatedBarDismissed, setIsPromoAnimatedBarDismissed] =
    React.useState(false);

  const {t} = useTranslation();
  const productTabRef = React.useRef(null);
  const mainListViewRef = React.useRef(null);
  const promosRef = React.useRef<BottomSheetRef>(null);

  React.useEffect(() => {
    if (locationName) {
      setDisplayLocationName(locationName);
    }
  }, [locationName]);

  React.useEffect(() => {
    getCartItemsQty();
    getWishlistItems(undefined, true, undefined);
  }, []);

  useFocusEffect(
    React.useCallback(() => {
      // TODO remove the updateDefaultDeliveryAddress to be inside the useeffect
      updateDefaultDeliveryAddress();
      getCartItemsQty();
      dispatch(SetIsTabsShowing(true));
      // Reset any store gift mode left active when returning to the store.
      const giftMode = getGiftModeCachedData();
      if (giftMode?.enteredFromNormalStore || giftMode?.storCartSyncedToGift) {
        endGiftMode();
      }

      return () => {}; // Return cleanup function
    }, [])
  );

  const getCartItemsQty = useCallback(async () => {
    await getCart();
  }, []);

  const navigateToSearch = useCallback(() => {
    navigateToProductListing(navigation, MarketplaceListingTemplate.SEARCH);
  }, []);

  const onRefresh = useCallback(() => {
    if (isRefreshing) {
      return;
    }
    setIsRefreshing(true);
    if (productTabRef.current?.refresh) {
      productTabRef.current?.refresh?.().finally(() => setIsRefreshing(false));
    }
  }, [isRefreshing]);

  const screenComponents = useMemo(
    () => [
      MarketPlaceLandingScreenComponents.BannersSection,
      MarketPlaceLandingScreenComponents.TopSection,
      MarketPlaceLandingScreenComponents.BottomSection,
    ],
    []
  );

  const onCategoryPressed = useCallback(
    (item) => {
      const urlKey = item?.custom_attributes?.find?.(
        (attr) => attr?.attribute_code === 'url_key'
      )?.value;

      const categoryItem = {
        screenTitle: item.name,
        categoryId: item.id,
        mainCategoryId: item.children !== '' ? item.id : undefined,
        categoryName: item.name,
        isVirtual: item?.isVirtual,
        urlKey: urlKey,
        // ...(item?.isVirtual ? digitalScreen : physicalScreen),
      };
      navigateToProductListing(
        navigation,
        MarketplaceListingTemplate.SEARCH,
        categoryItem
      );
    },
    [navigation, t]
  );
  const onCopyPromoCodePressed = useCallback(
    (promoCode) => {
      promosRef.current?.close?.();
      Clipboard.setString(promoCode);
      dispatch(SetToast(t('Digitals.PromoCopied.SuccessMsg'), 'success'));
    },
    [t]
  );

  const onDeliveryAddressPressed = useCallback(() => {
    if (hasDefaultDeliveryAddress === true) {
      dispatch(SetIsTabsShowing(false));
      navigation.navigate(
        MarketPlaceRoutesList.PHYSICAL.PHYSICAL_MANAGE_DELIVERY_ADDRESSES,
        {
          products: [],
          cartTotal: {},
          fromLandingScreen: true,
        }
      );
    }
  }, [dispatch, hasDefaultDeliveryAddress, navigation]);

  const fetchData = useCallback(
    async (
      request: ListViewRequest
    ): Promise<ListViewResponse<{item: SearchItem; index: number}>> => {
      const digitalPagination = request?.pagination?.digitalPagination;
      const physicalPagination = request?.pagination?.physicalPagination;
      console.log(
        'pagination',
        {digitalPagination, physicalPagination},
        digitalPagination?.offset * digitalPagination?.limit
      );

      if (digitalPagination?.isCompleted && physicalPagination?.isCompleted) {
        return {
          data: [],
          pagination: undefined,
        };
      }
      const limit = 20;
      const [pysical, digital] = await Promise.all([
        !physicalPagination?.isCompleted
          ? api.API_Calls.Store.getProducts({
              search: {
                pageSize: physicalPagination?.limit || limit,
                currentPage: physicalPagination?.offset || 0,
                productType: MarketplaceProductType.Configurable,
                isPhysicalProduct: true,
              },
            })
          : null,
        !digitalPagination?.isCompleted
          ? api.API_Calls.Store.getProducts({
              search: {
                pageSize: digitalPagination?.limit || limit,
                currentPage: digitalPagination?.offset || 0,
                productType: MarketplaceProductType.Configurable,
                isPhysicalProduct: false,
              },
            })
          : null,
      ]);

      // Shuffle function to randomize array order
      const shuffle = <T>(array: T[]): T[] => {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
      };

      let items = [...(pysical?.products || []), ...(digital?.products || [])];
      items = shuffle(items) || [];

      return {
        data: items.map((item: SearchItem, index: number) => ({item, index})),
        pagination: {
          ...request?.pagination,
          digitalPagination: digitalPagination?.isCompleted
            ? digitalPagination
            : {
                offset: (digitalPagination?.offset ?? 0) + 1,
                limit: digitalPagination?.limit || limit,
                count: digital?.total_count,
                isCompleted:
                  digitalPagination?.offset * digitalPagination?.limit >=
                  digital?.total_count,
              },
          physicalPagination: physicalPagination?.isCompleted
            ? physicalPagination
            : {
                offset: (physicalPagination?.offset ?? 0) + 1,
                limit: physicalPagination?.limit || limit,
                count: pysical?.total_count,
                isCompleted:
                  physicalPagination?.offset * physicalPagination?.limit >=
                  pysical?.total_count,
              },
        },
      };
    },
    []
  );

  const goToProductDetails = useCallback(
    (item: ProductCardInfo, isNavigate = true) => {
      if (!item) {
        return;
      }

      const childSku = item?.child_sku ?? undefined;
      const sku = item.sku;

      if (!childSku && !sku) {
        return;
      }

      const productItem = {
        sku,
        childSku,
        itemName: item?.name,
        productSourceType:
          getProductSourceType({
            product_type: item.type_id,
            is_virtual_product: item.is_virtual_product,
          }) || undefined,
      };
      if (isNavigate) {
        marketplaceNavigate(MarketPlaceRoutesList.PRODUCT_DETAILS, productItem);
      } else {
        setProductDetailsData(productItem);
        productDetailsRef.current?.open();
      }
    },
    []
  );
  return {
    productTabRef,
    isRefreshing,
    screenComponents,
    mainListViewRef,
    isPromoAnimatedBarDismissed,
    t,
    onRefresh,
    fetchData,
    navigateToSearch,
    onCategoryPressed,
    promosRef,
    onCopyPromoCodePressed,
    onDeliveryAddressPressed,
    setIsPromoAnimatedBarDismissed,
    productDetailsData,
    setProductDetailsData,
    goToProductDetails,
    hasDefaultDeliveryAddress,
    displayLocationName, // Use displayLocationName instead of locationName
    streetNameEn,
    productDetailsRef,
  };
};

export default useController;
