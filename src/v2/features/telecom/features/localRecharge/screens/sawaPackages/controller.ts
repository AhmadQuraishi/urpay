import {
  useCallback,
  useMemo,
  useState,
  useEffect,
  type RefObject,
} from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import API from 'urpay/api';
import { SetToast } from 'urpay/redux/redux.actions';
import { getUserAvailableBalance } from 'urpay/redux/redux.selectors';
import type {
  SawaProductType,
  SawaCatalogType,
} from 'src/features/telecom/api/sawaRecharge.types';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import { useLocalRechargeContext } from '../../context';
import { IRadioButtonCellProps } from 'src/v2/components/molecules/radioButtonCell';
import { Util } from 'src/util';
import type { BottomSheetRef } from 'src/v2/components/organisms/bottomSheet';
import { CATALOGS_KEYS } from '../../../../util/constants';
import languageUtil from 'src/util/languageUtil.ts';

const useController = (modalRef?: RefObject<BottomSheetRef | null>) => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const { i18n } = useTranslation();
  const availableBalance = useSelector(getUserAvailableBalance);

  const {
    provider,
    isEditMode,
    product: contextProduct,
    setProduct,
    setIsEditMode,
  } = useLocalRechargeContext();
  const isArabic = i18n.language === 'ar';

  const [products, setProducts] = useState<SawaProductType[]>([]);
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);

  // Pre-select the product from context when in edit mode
  useEffect(() => {
    if (isEditMode && contextProduct && products.length > 0) {
      const matchingProduct = products.find((p) => p.id === contextProduct.id);
      if (matchingProduct) {
        setProduct(matchingProduct);
      }
    }
  }, [isEditMode, contextProduct, products]);

  const getCatalogs = useCallback(async () => {
    try {
      const response =
        await API.API_Calls.SawaRechargeV2.getTelecomCatalogsList({
          providerCode: String(provider?.id || provider),
          limit: 100,
          offset: 0,
        });
      if (response.withError === true) {
        throw response;
      }
      const catalogs = 'body' in response ? response.body?.catalogs || [] : [];
      // Filter for Sawa Packages (VOICE_AND_DATA) catalog
      const catalog = catalogs.find(
        (c: SawaCatalogType) => c.type === CATALOGS_KEYS.VOICE_AND_DATA
      );
      if (!catalog) {
        return {
          data: [],
          pagination: {
            hasNextPage: false,
            total: 0,
          },
        };
      }
      return await getProducts(catalog);
    } catch (e: any) {
      console.error({ getCatalogsError: e, message: e?.message });
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      setInitialLoading(false);
      return {
        data: [],
        pagination: {
          hasNextPage: false,
          total: 0,
        },
      };
    }
  }, [provider]);

  const getProducts = useCallback(
    async (catalog: SawaCatalogType) => {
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

        const productsList =
          'body' in response ? response.body?.products || [] : [];
        setProducts(productsList);
        const items: IRadioButtonCellProps[] = productsList.map((product) => {
          const title = languageUtil.GetVariableTranslation({
            en: product.productNameEn,
            ar: product.productNameAr,
          });
          const subtitle = languageUtil.GetVariableTranslation({
            en: product.validityEn,
            ar: product.validityAr,
          });

          return {
            id: product.id,
            title: title || product.productName || '',
            subtitle: subtitle || product.validityEn || '',

            selected: false,
            onSelect: () => {},
            size: 'large',
            product: product,
          };
        });
        return {
          data: items,
          pagination: {
            hasNextPage: false,
            total: items.length,
          },
        };
      } catch (e: any) {
        console.error('getTelecomProductsList', e);
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        return {
          data: [],
          pagination: {
            hasNextPage: false,
            total: 0,
          },
        };
      } finally {
        Util.Functions.LayoutAnimation('easeInEaseOut');
        setInitialLoading(false);
      }
    },
    [provider]
  );

  const handleSelect = useCallback(
    (id: string) => {
      const product = products.find((p) => p.id === id);
      if (product) {
        setProduct(product);
      }
    },
    [products]
  );

  const handleNext = useCallback(async () => {
    if (!contextProduct || !provider) {
      return;
    }

    const totalAmount = Number(contextProduct.priceWithVat || 0);
    const walletBalance = Number(availableBalance ?? 0);

    if (totalAmount > walletBalance) {
      modalRef?.current?.open();
      return;
    }

    if (isEditMode) {
      // In edit mode, navigate back to confirmation
      setIsEditMode(false)
      navigation.goBack();
    } else {
      // Normal flow, navigate to number input screen
      (navigation as any).navigate(PrivateRoutes.TELECOM.LOCAL.NUMBER);
    }
  }, [
    contextProduct,
    provider,
    navigation,
    isEditMode,
    modalRef,
    availableBalance,
  ]);

  const footerProps = useMemo(
    () => ({
      primaryButton: {
        label: { key: 'Next.Button' },
        onPress: handleNext,
        disabled: !contextProduct,
        loading: loading,
      },
    }),
    [handleNext, contextProduct, loading]
  );

  return {
    loading: loading || initialLoading,
    footerProps,
    getCatalogs,
    product: contextProduct,
    handleSelect,
  };
};

export default useController;
