import {useCallback, useMemo, useState, useRef, useEffect} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {useNavigation} from '@react-navigation/native';
import API from 'urpay/api';
import {getUserAvailableBalance} from 'urpay/redux/redux.selectors';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {useInternationalRechargeContext} from '../../context';
import {INTERNATIONAL_SUFFIX} from '../../../../util/constants';
import {SetToast} from 'urpay/redux/redux.actions/setToast';
import {Util} from 'src/util';
import {InternationalProductType} from '../../context/types';
import type {
  ListViewRequest,
  ListViewResponse,
} from 'src/v2/components/organisms/screenListView';
import {BottomSheetRef} from 'src/v2/components/organisms/bottomSheet';

interface MappedProductItem {
  id: string;
  title: string;
  subtitle: string;
  amount: string;
  currency: string;
  product: InternationalProductType;
  selected: boolean;
}

const useController = (modalRef: React.RefObject<BottomSheetRef | null>) => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const context = useInternationalRechargeContext();
  const availableBalance = useSelector(getUserAvailableBalance);

  const {provider, product: selectedProduct,setProduct} = context;

  const [isLoading, setIsLoading] = useState(false);
  const [products, setProducts] = useState<MappedProductItem[]>([]);


  const buildListResponse = useCallback(
    (items: MappedProductItem[]): ListViewResponse<MappedProductItem> => ({
      data: items,
      pagination: {
        hasNextPage: false,
        total: items.length,
      },
    }),
    [],
  );

  const fetchProducts = useCallback(
    async (
      _request?: ListViewRequest,
    ): Promise<ListViewResponse<MappedProductItem>> => {
      if (!provider?.providerCode) {
        return buildListResponse([]);
      }

      setIsLoading(true);
      try {
        const response = await API.API_Calls.HoiV2.getProviderProducts({
          providerCode: provider.providerCode,
        });

        if (response.withError) {
          throw response;
        }

        const fetchedProducts: InternationalProductType[] =
          response.body?.HOIProviderProductsInquiryRs || [];
        const mappedProducts = fetchedProducts.map(item => ({
          id: item.productCode,
          title: item.productName,
          subtitle: `${item.receiveValue} ${item.receiveCurrency}`,
          amount: item.productValue?.toFixed(2) || '0.00',
          currency: 'SAR',
          product: item,
          selected: selectedProduct?.productCode === item.productCode,
        }));
        setProducts(mappedProducts);
        return buildListResponse(mappedProducts);
      } catch (e: any) {
        dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
        return buildListResponse(products);
      } finally {
        Util.Functions.LayoutAnimation('easeInEaseOut');
        setIsLoading(false);
      }
    },
    [buildListResponse, provider?.providerCode, dispatch],
  );

  const handleProductSelect = useCallback(
    (id: string, item: MappedProductItem) => {
      setProduct(item.product);
    },
    [setProduct],
  );

  const handleProviderPress = useCallback(() => {
    (navigation as any).navigate(PrivateRoutes.TELECOM.INTL_V2.PROVIDERS, { screenNameSuffix: INTERNATIONAL_SUFFIX });
  }, [navigation]);

  const handleNext = useCallback(() => {
    if (!selectedProduct) return;

    const totalAmount = selectedProduct.productValue;
    if (parseFloat(availableBalance) < parseFloat(String(totalAmount))) {
      modalRef.current?.open();
      return;
    }
    if(context.isReorder) {
      (navigation as any).goBack();
    } else {
      (navigation as any).navigate(PrivateRoutes.TELECOM.INTL_V2.CONFIRMATION, { screenNameSuffix: INTERNATIONAL_SUFFIX });
    }
  }, [selectedProduct, availableBalance, navigation, modalRef]);

  // Footer props
  const footerProps = useMemo(
    () => ({
      primaryButton: {
        label: {key: 'beneficiaries.next'},
        onPress: handleNext,
        disabled: !selectedProduct,
      },
    }),
    [selectedProduct, handleNext],
  );

  // Header props with provider info
  const headerProps = useMemo(
    () => ({
      headerLabel: provider?.providerName || {key: 'Telecom.International.Header'},
      subTitleLabel: {key: 'neoC&P.VodaP.Des1'},
      closeIndicator: 'POP' as const,
      onHeaderPress: handleProviderPress,
      rightActions: [
        {
          iconName: 'chevronDown',
          onPress: handleProviderPress,
        },
      ],
    }),
    [provider, handleProviderPress],
  );

  return {
    isLoading,
    selectedProduct,
    provider,
    headerProps,
    footerProps,
    handleProductSelect,
    handleProviderPress,
    handleNext,
    fetchProducts
  };
};

export default useController;

