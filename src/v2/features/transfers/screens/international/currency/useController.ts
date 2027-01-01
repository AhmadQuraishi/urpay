// @ts-nocheck
import {useCallback, useState} from 'react';
import {transferService} from 'src/v2/features/transfers/business';
import type {ICurrency} from 'src/v2/features/transfers/business/types';
import {useDispatch} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';
import API from 'urpay/api';
import {
  ListViewRequest,
  ListViewResponse,
} from 'src/v2/components/organisms/screenListView';

export interface IUseCurrencyControllerProps {
  selectedCountry?: {countryCode: string};
  selectedDeliveryOption?: string;
  selectedCurrency?: {currencyIso3Code: string};
  onSelectCurrency: (currency: {currencyIso3Code: string}) => void;
  loading?: boolean;
}

export const useController = ({
  selectedCountry,
  selectedDeliveryOption,
  selectedCurrency,
  onSelectCurrency,
  loading: externalLoading = false,
}: IUseCurrencyControllerProps) => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);

  // Fetch data function for ScreenWithListView
  const fetchData = useCallback(
    async (request?: ListViewRequest): Promise<ListViewResponse<ICurrency>> => {
      if (!selectedCountry?.countryCode || !selectedDeliveryOption) {
        return {data: []};
      }

      try {
        setLoading(true);
        const currenciesList = await transferService.getCurrencies({
          receiverCountry: selectedCountry,
          deliveryOption: selectedDeliveryOption,
        });

        return {
          data: currenciesList,
        };
      } catch (error: any) {
        console.error('Error fetching currencies:', error);
        const errorMessage = API.getErrorMessage(
          error?.errorCode || 'UNKNOWN_ERROR',
          error
        );
        dispatch(SetToast(errorMessage, 'danger'));
        throw error;
      } finally {
        setLoading(false);
      }
    },
    [selectedCountry, selectedDeliveryOption, dispatch]
  );

  return {
    isLoading: externalLoading || loading,
    fetchData,
  };
};

