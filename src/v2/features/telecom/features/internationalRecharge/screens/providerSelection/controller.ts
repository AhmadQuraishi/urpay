import {useCallback, useMemo, useState, useEffect} from 'react';
import {useDispatch} from 'react-redux';
import {useNavigation} from '@react-navigation/native';
import API from 'urpay/api';
import {useInternationalRechargeContext} from '../../context';
import {SetToast} from 'urpay/redux/redux.actions/setToast';
import {Util} from 'src/util';
import {useTheme} from 'src/Theme/useTheme';
import {InternationalProviderType} from '../../context/types';
import type {
  ListViewRequest,
  ListViewResponse,
} from 'src/v2/components/organisms/screenListView';

interface MappedProviderItem {
  id: string;
  title: string;
  avatar: {
    iconName: string;
    iconType?: string;
    backgroundColor?: string;
    size?: string;
  };
  provider: InternationalProviderType;
}

const useController = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const context = useInternationalRechargeContext();
  const {AppStylesV2} = useTheme();

  const {country} = context;

  const [isLoading, setIsLoading] = useState(true);



  const buildListResponse = useCallback(
    (items: MappedProviderItem[]): ListViewResponse<MappedProviderItem> => ({
      data: items,
      pagination: {
        hasNextPage: false,
        total: items.length,
      },
    }),
    [],
  );

  const fetchProviders = useCallback(
    async (
      _request?: ListViewRequest,
    ): Promise<ListViewResponse<MappedProviderItem>> => {
      if (!country?.countryCode) {
        return buildListResponse([]);
      }

      setIsLoading(true);
      try {
        const response = await API.API_Calls.HoiV2.hoiProviders({
          countryCode: country.countryCode,
        });

        if (response.withError === true) {
          throw response;
        }

        const providers = response.body.HOICountryProvidersInquiryRs || [];
        const mappedProviders = providers.map(provider => ({
          id: provider.providerCode,
          title: provider.providerName,
          avatar: {
            iconName: provider.providerLogos?.[0]?.x || '',
            iconType: 'img',
            backgroundColor: AppStylesV2.background_accent,
            size: 'small',
          },
          provider,
        }));
        return buildListResponse(mappedProviders);
      } catch (e: any) {
        dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
        return buildListResponse([]);
      } finally {
        Util.Functions.LayoutAnimation('easeInEaseOut');
        setIsLoading(false);
      }
    },
    [AppStylesV2.background_accent, buildListResponse, country?.countryCode, dispatch],
  );


  const handleProviderSelect = useCallback(
    (id: string, item: MappedProviderItem) => {
      // Update context with selected provider
      context.setProvider(item.provider);
      // Clear products to force refetch
      context.setProducts([]);
      context.setProduct(null);

      // Navigate back to products screen
      (navigation as any).goBack();
    },
    [context, navigation],
  );

  // Header props
  const headerProps = useMemo(
    () => ({
      headerLabel: {key: 'Telecom.IntProvider.Section'},
      subTitleLabel: {key: 'Telecom.IntProvider.Description'},
      closeIndicator: 'POP' as const,
    }),
    [],
  );



  return {
    isLoading,
    headerProps,
    handleProviderSelect,
    fetchProviders,
  };
};

export default useController;

