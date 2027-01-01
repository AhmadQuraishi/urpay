import * as React from 'react';
import {useCallback} from 'react';
import {useNavigation} from '@react-navigation/core';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';
import {
  type DMPWishlistItem,
  type DigitalProductPlaceholder,
} from 'src/v2/features/marketplace/api/marketplace.types';
import useCartButtonHook from 'src/v2/features/marketplace/hooks/useCartButton';
import MarketPlaceRoutesList from 'src/v2/features/marketplace/routes/RoutesList';
import {
  initialPlaceHolders,
  navigateToDMPLanding,
} from 'src/v2/features/marketplace/digital/util';
import {getIsGiftMode} from 'src/v2/features/marketplace/util/index';
import API from 'urpay/api';
import {SetToast} from 'urpay/redux/redux.actions';
import {
  getWishlistItems,
  toggleWishlistItem,
} from 'src/v2/features/marketplace/digital/util/wishlistUtil';
import {addOrIncrementItemQuantity} from 'src/v2/features/marketplace/digital/util/cartUtil';
import {
  ListViewRequest,
  ListViewResponse,
} from 'src/v2/components/organisms/screenListView';

const useController = () => {
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const cartButton = useCartButtonHook();
  const [version, setVersion] = React.useState(0);
  const wishlistFromStore = useSelector(
    (state: any) => state.DMPWishlist.wishlistItems
  );

  const [isLoading, setIsLoading] = React.useState(false);
  const [totalCount, setTotalCount] = React.useState<number | null>(null);

  const wishListData = React.useMemo(() => {
    const items =
      Object.values(wishlistFromStore)?.sort?.(
        (a, b) => a?.sort_number - b?.sort_number
      ) ?? [];
    if (items.length < 1 && totalCount !== 0) {
      return initialPlaceHolders;
    }

    return items.length % 2 === 0
      ? items
      : [...items, {placeholder: true, transparent: true}];
  }, [wishlistFromStore, totalCount]);

  // React.useEffect(() => {
  //   setVersion((prevVersion) => prevVersion + 1);
  // }, [wishListData]);

  const fetchWishlistData = useCallback(
    async (
      request?: ListViewRequest
    ): Promise<ListViewResponse<{item: any; index: number}>> => {
      const offset = request?.pagination?.offset ?? 0;
      const limit = request?.pagination?.limit ?? 100;
      console.log('request', request, version);

      if (request?.pagination?.isCompleted) {
        return {
          data: [],
          pagination: undefined,
        };
      }
      const {total_count, wishlist} = await getWishlistItems(
        {
          currentPage: offset,
          pageSize: 1000,
        },
        false,
        undefined
      );
      setTotalCount(total_count ?? 0);

      const data = wishlist
        .slice(0, limit)
        .map((item, index) => ({item, index}));
      console.log('data', data);
      return {
        data: data,
        pagination: {
          ...request?.pagination,
          total: total_count ?? 0,
          offset: offset + 1,
          isCompleted:
            offset * limit >= (request?.pagination?.count ?? total_count),
        },
      };
    },
    [version]
  );

  const goToProductDetails = React.useCallback(
    (item: DMPWishlistItem | DigitalProductPlaceholder | null) => {
      navigation.navigate(MarketPlaceRoutesList.PRODUCT_DETAILS, {
        sku: item?.sku,
      });
    },
    []
  );

  const goToLanding = React.useCallback(() => {
    if (getIsGiftMode(false)) {
      navigation.canGoBack() && navigation.goBack();
    } else {
      navigateToDMPLanding(navigation);
    }
  }, [navigation]);

  const addToCart = useCallback(async (sku: string) => {
    try {
      await addOrIncrementItemQuantity(sku);
      dispatch(
        SetToast(t('digitalMarketplace.addToCartSuccessMsg'), 'success')
      );
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e?.errorCode), 'danger'));
    }
  }, []);

  return {
    t,
    cartButton,
    goToProductDetails,
    goToLanding,
    totalCount,
    wishListData,
    addToCart,
    fetchWishlistData,
    setVersion,
    isLoading,
    version,
  };
};
export default useController;
