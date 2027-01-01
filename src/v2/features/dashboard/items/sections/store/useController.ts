import {useNavigation} from '@react-navigation/core';
import {useCallback, useEffect, useState, useRef, useMemo} from 'react';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import API from 'urpay/api';
import {useDispatch} from 'react-redux';
import {SetHasUnopenedDMPGifts} from 'urpay/redux/redux.actions';
import MarketPlaceRoutesList from 'src/features/marketplace/routes/RoutesList';
import {
  MarketplaceProductType,
  MediaGalleryEntryRole,
  ProductListSortBy,
} from 'src/features/marketplace/api/marketplace.types';
import {getScreenWidth} from 'urpay/utils/dimensionsUtil';
import {
  ISectionController,
  ISectionProps,
} from '../../../interface/section.interface';
import {Product, ProductsList} from './types';
import {VIEW_STATUS_TYPE} from '../../../components/templates/dashboardSection';
import {VIEW_STATUS} from '../../../constants';
import Env from 'urpay/env';
import {GetProductListConfig} from 'src/v2/features/marketplace/api/marketplace.types';

interface ISectionControllerExtended extends ISectionController<Product> {
  itemWidth: number;
  itemHeight: number;
  cardWidth: number;
  handleMedia: (
    media: Product['media_gallery_entries'] | null | undefined
  ) => string | undefined;
  topProductsConfiguration: GetProductListConfig;
}

const useController = (props: ISectionProps): ISectionControllerExtended => {
  // State
  const [data, setData] = useState<Product[]>([]);
  const [status, setStatus] = useState<VIEW_STATUS_TYPE>(VIEW_STATUS.NONE);

  // Constants

  const CARD_WIDTH = getScreenWidth() * 0.45;
  const ITEM_WIDTH = CARD_WIDTH;
  const PRODUCTS_PAGE_SIZE = 5;
  const CARD_ASPECT_RATIO = 5 / 3.5;
  const ITEM_HEIGHT =
    (ITEM_WIDTH - getScreenWidth() * 0.03) * CARD_ASPECT_RATIO;

  // Refs
  const isMounted = useRef(true);

  // Hooks
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      isMounted.current = false;
    };
  }, []);

  // Initial data fetch
  useEffect(() => {
    getDMPSplitToken();
  }, []);

  // Handle refresh
  useEffect(() => {
    if (props.isRefresh) {
      onRetry();
    }
  }, [props.isRefresh]);

  // Fetch products data
  const fetchData = useCallback(async () => {
    if (!isMounted.current) {
      return;
    }

    try {
      setStatus(VIEW_STATUS.LOADING);

      const productsResponse: ProductsList =
        await API.API_Calls.Store.getProducts({
          search: {
            pageSize: PRODUCTS_PAGE_SIZE,
            sortBy: ProductListSortBy.BestSeller,
            filterOn: ProductListSortBy.BestSeller,
            productType: MarketplaceProductType.Configurable,
            sortOrder: 'ASC',
            bestSellerRankFrom: '1',
          },
        });

      if (!isMounted.current) {
        return;
      }

      const products = productsResponse.products || [];
      setData(products);
      setStatus(
        products.length === 0 ? VIEW_STATUS.EMPTY : VIEW_STATUS.SUCCESS
      );
    } catch (error) {
      if (!isMounted.current) {
        return;
      }

      console.error('Error fetching products:', error);
      setStatus(VIEW_STATUS.ERROR);
    }
  }, []);

  const topProductsConfiguration: GetProductListConfig = useMemo(() => {
    return {
      pageSize: PRODUCTS_PAGE_SIZE,
      productType: MarketplaceProductType.Configurable,
      sortOrder: 'ASC',
      bestSellerRankFrom: '1',
      filterOn: ProductListSortBy.BestSeller,
    };
  }, []);

  // Generate DMP split token
  const generateDMPSplitToken = useCallback(async (): Promise<{
    success: boolean;
  }> => {
    try {
      const dmpSplitToken = await API.API_Calls.Store.getMarketplaceToken({
        purpose: 'dmpSplit',
      });

      if (!isMounted.current || !dmpSplitToken) {
        return {success: false};
      }

      const token = String(dmpSplitToken);
      API.setHeaderData({Authorization: `Bearer ${token}`});
      API.setNGOHeaderData({Authorization: `Bearer ${token}`});

      dispatch(SetHasUnopenedDMPGifts(dmpSplitToken?.body?.has_unopened_gifts));
      return {success: true};
    } catch (error) {
      console.error('Error generating DMP token:', error);
      return {success: false};
    }
  }, [dispatch]);

  // Get DMP split token and fetch data
  const getDMPSplitToken = useCallback(async () => {
    try {
      const {success} = await generateDMPSplitToken();
      if (success && isMounted.current) {
        await fetchData();
      } else if (isMounted.current) {
        setStatus(VIEW_STATUS.ERROR);
      }
    } catch (error) {
      if (isMounted.current) {
        console.error('Error in token or product fetch:', error);
        setStatus(VIEW_STATUS.ERROR);
      }
    }
  }, [generateDMPSplitToken, fetchData]);

  // Handle item press
  const onItemPress = useCallback(
    (item?: Product) => {
      navigation.navigate(PrivateRoutes.DASHBOARD.MP_NAVIGATION, {
        screen: MarketPlaceRoutesList.PRODUCT_DETAILS,
        params: {
          childSku: item?.child_sku,
          hideCart: true,
        },
      });
    },
    [navigation]
  );

  // Navigate to marketplace
  const viewAll = useCallback(() => {
    navigation.navigate('MarketPlace');
  }, [navigation]);

  // Retry data fetch
  const onRetry = useCallback(async () => {
    if (!isMounted.current) {
      return;
    }

    setData([]);
    setStatus(VIEW_STATUS.LOADING);

    // Add small delay to show loading state
    setTimeout(() => {
      getDMPSplitToken();
    }, 750);
  }, [getDMPSplitToken]);

  const handleMedia = (
    media: Product['media_gallery_entries'] | null | undefined
  ): string | undefined => {
    const galleryEntry =
      media?.find((itemGallery) =>
        itemGallery?.types?.includes?.(MediaGalleryEntryRole.Small)
      )?.file ?? '';

    return galleryEntry
      ? `${Env.BASE_URL_DMP}/media/catalog/product${galleryEntry}`
      : '';
  };

  return {
    status,
    data,
    fetchData,
    onItemPress,
    viewAll,
    onRetry,
    handleMedia,
    itemWidth: ITEM_WIDTH,
    itemHeight: ITEM_HEIGHT,
    cardWidth: CARD_WIDTH,
    topProductsConfiguration,
  };
};

export default useController;
