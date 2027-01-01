import React, {
  useCallback,
  useMemo,
  useState,
  useEffect,
  type RefObject,
} from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation, useRoute } from '@react-navigation/native';
import API from 'urpay/api';
import { SetToast } from 'urpay/redux/redux.actions';
import { getUserAvailableBalance } from 'urpay/redux/redux.selectors';
import { useTheme } from 'src/Theme/useTheme';
import type {
  SawaProviderType,
  SawaProductType,
  SawaCatalogType,
} from 'src/features/telecom/api/sawaRecharge.types';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import { useLocalRechargeContext } from '../../context';
import { IChipFilterItem } from 'src/v2/components/molecules/chipsFilterGroup';
import { Util } from 'urpay/utils/index';
import type { BottomSheetRef } from 'src/v2/components/organisms/bottomSheet';
import {
  CATALOGS_KEYS,
  PROVIDERS,
  PROVIDERS_META,
  PROVIDERS_SUFFIX,
} from '../../../../util/constants';

const useController = (modalRef?: RefObject<BottomSheetRef | null>) => {
  const { AppStylesV2 } = useTheme();
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const route = useRoute();
  const context = useLocalRechargeContext();

  const { provider: rawRouteProvider } = (route.params || {}) as {
    provider?: SawaProviderType | string | number;
  };
  // Deep links pass only the provider id.
  const routeProvider = useMemo(
    () =>
      rawRouteProvider !== undefined && typeof rawRouteProvider !== 'object'
        ? ({ id: Number(rawRouteProvider) } as SawaProviderType)
        : (rawRouteProvider as SawaProviderType | undefined),
    [rawRouteProvider]
  );
  const provider = context.provider || routeProvider;
  const providerId = String(provider?.id || '');
  const screenNameSuffix = PROVIDERS_SUFFIX[providerId];

  // Update context when provider changes
  React.useEffect(() => {
    if (routeProvider && !context.provider) {
      context.setProvider(routeProvider);
    }
  }, [routeProvider, context]);

  const [selectedProduct, setSelectedProduct] =
    useState<SawaProductType | null>(null);
  const [products, setProducts] = useState<SawaProductType[]>([]);
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);

  // Get edit mode state from context
  const { isEditMode, product: contextProduct } = context;

  const isZain = useMemo(() => providerId === PROVIDERS.ZAIN, [providerId]);
  const isMobily = useMemo(() => providerId === PROVIDERS.MOBILY, [providerId]);

  const providerMeta = useMemo(() => {
    return PROVIDERS_META[providerId] || {};
  }, [providerId]);

  const headerTitle = useMemo(() => {
    if (isMobily) {
      return { key: 'neoC&P.MobilyRe.Title1' };
    }
    if (isZain) {
      return { key: 'neoC&P.ZainRe.Title1' };
    }
    return { key: 'neopC&P.SawaRe.Title1' };
  }, [isMobily, isZain]);

  const headerDescription = useMemo(() => {
    return { key: 'neoC&P.ZainRe.Des1' };
  }, []);

  const sectionTitle = useMemo(() => {
    return { key: 'neoC&P.MobilyRe.Section1' };
  }, []);

  const providerImage = useMemo(() => {
    const iconEntry = providerMeta.iconEntry || {};
    const icon = providerMeta.icon || {};

    return {
      iconEntry: icon,
      backgroundColor: icon.bgColor || AppStylesV2.background_accent,
    };
  }, [providerMeta, AppStylesV2]);

  // Fetch catalogs and products on mount
  useEffect(() => {
    if (!provider) return;

    const getCatalogs = async () => {
      try {
        const response =
          await API.API_Calls.SawaRechargeV2.getTelecomCatalogsList({
            providerCode: String(provider.id || provider),
            limit: 100,
            offset: 0,
          });
        if (response.withError === true) {
          throw response;
        }
        const catalog =
          'body' in response ? response.body?.catalogs?.[0] : undefined;
        if (catalog) {
          getProducts(catalog);
        } else {
          setInitialLoading(false);
        }
      } catch (e: any) {
        console.error({ getCatalogsError: e, message: e?.message });
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        setInitialLoading(false);
      }
    };

    const getProducts = async (catalog: SawaCatalogType) => {
      try {
        const response =
          await API.API_Calls.SawaRechargeV2.getTelecomProductsList({
            catalogId: catalog?.id,
            limit: 100,
            offset: 0,
          });
        if (response.withError === true) {
          throw response;
        }

        const { icon } =
          catalog?.type === CATALOGS_KEYS.VOICE
            ? PROVIDERS_META[String(provider?.id || provider)]
            : {};

        const productsList =
          'body' in response ? response.body?.products || [] : [];
        setProducts(productsList);
      } catch (e: any) {
        console.error('getTelecomProductsList', e);
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      } finally {
        Util.Functions.LayoutAnimation('easeInEaseOut');
        setInitialLoading(false);
      }
    };

    getCatalogs();
  }, [provider, dispatch, AppStylesV2]);

  // Pre-select the product from context when in edit mode
  useEffect(() => {
    if (isEditMode && contextProduct && products.length > 0) {
      const matchingProduct = products.find((p) => p.id === contextProduct.id);
      if (matchingProduct) {
        setSelectedProduct(matchingProduct);
      }
    }
  }, [isEditMode, contextProduct, products]);

  // Map products to chips format
  const chipsList: IChipFilterItem[] = useMemo(() => {
    return products.map((product, index) => ({
      label: `${product.priceWithoutVat} SAR`,
      value: product,
    }));
  }, [products, selectedProduct]);

  // Note: VAT is calculated by the API during validation
  // We show the base amount here, actual total with VAT comes from API response
  const totalAmount = useMemo(() => {
    return selectedProduct?.priceWithVat || 0;
  }, [selectedProduct]);

  const handleAmountSelection = useCallback(
    (selectedIndexes: number[], selectedValues: any[]) => {
      if (selectedValues.length > 0) {
        const product = selectedValues[0] as SawaProductType;
        setSelectedProduct(product);
      } else {
        setSelectedProduct(null);
      }
    },
    []
  );

  const availableBalance = useSelector(getUserAvailableBalance);

  const handleNext = useCallback(async () => {
    if (!selectedProduct || !provider) {
      return;
    }

    const totalAmount = Number(selectedProduct.priceWithVat || 0);
    const walletBalance = Number(availableBalance ?? 0);

    if (totalAmount > walletBalance) {
      modalRef?.current?.open();
      return;
    }

    setLoading(true);
    try {
      // Update context with product
      context.setProduct(selectedProduct);
      console.log({ context });

      if (isEditMode) {
        context.setIsEditMode(false);
        // In edit mode, navigate back to confirmation
        navigation.goBack();
      } else {
        // Normal flow, navigate to number input screen
        (navigation as any).navigate(PrivateRoutes.TELECOM.LOCAL.NUMBER, {
          screenNameSuffix,
        });
      }
    } catch (e: any) {
      console.error({ handleNextError: e, message: e?.message });
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    } finally {
      setLoading(false);
    }
  }, [
    selectedProduct,
    provider,
    navigation,
    dispatch,
    context,
    isEditMode,
    context.setIsEditMode,
    modalRef,
    availableBalance,
  ]);

  return {
    headerTitle,
    headerDescription,
    sectionTitle,
    providerImage,
    chipsList,
    selectedProduct,
    totalAmount,
    loading: loading || initialLoading,
    handleAmountSelection,
    handleNext,
  };
};

export default useController;
